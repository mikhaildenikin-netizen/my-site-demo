// Локальный тест: SMTP заглушка не пересылает сообщения в интернет.
import "dotenv/config";
import assert from "node:assert/strict";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { db, pool } from "../src/db";
import { leads } from "../src/db/schema";
const source = "local-smtp-test";
const messages: { recipient: string; content: string }[] = [];
let reject = false;
const smtp = createServer((socket) => {
  socket.setEncoding("utf8");
  socket.write("220 local-test ESMTP ready\r\n");
  let buffer = "", inData = false, recipient = "";
  let lines: string[] = [];
  socket.on("data", (chunk) => {
    buffer += String(chunk);
    while (buffer.includes("\r\n")) {
      const index = buffer.indexOf("\r\n");
      const line = buffer.slice(0, index); buffer = buffer.slice(index + 2);
      if (inData) {
        if (line === ".") {
          messages.push({ recipient, content: lines.join("\r\n") });
          inData = false; lines = []; socket.write("250 accepted locally only\r\n");
        } else lines.push(line.startsWith("..") ? line.slice(1) : line);
      } else if (/^(EHLO|HELO)/i.test(line)) socket.write("250-local-test\r\n250-AUTH PLAIN\r\n250 SIZE 1048576\r\n");
      else if (/^AUTH /i.test(line)) socket.write("235 authenticated for test\r\n");
      else if (/^MAIL FROM:/i.test(line)) socket.write("250 ok\r\n");
      else if (/^RCPT TO:/i.test(line)) { recipient = line; socket.write(reject ? "550 test rejection\r\n" : "250 ok\r\n"); }
      else if (/^DATA/i.test(line)) { inData = true; socket.write("354 end with dot\r\n"); }
      else if (/^QUIT/i.test(line)) socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
  socket.on("error", () => {});
});
async function main() {
  await new Promise<void>((resolve) => smtp.listen(2526, "127.0.0.1", resolve));
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", "3102", "--hostname", "127.0.0.1"], {
    env: { ...process.env, SMTP_HOST: "127.0.0.1", SMTP_PORT: "2526", SMTP_USER: "local-test@example.invalid", SMTP_PASSWORD: "local-test-not-a-real-secret", SMTP_FROM: "local-test@example.invalid" },
    stdio: "ignore",
  });
  try {
    let ready = false;
    for (let i = 0; i < 45; i++) {
      try { if ((await fetch("http://127.0.0.1:3102/api/health")).ok) { ready = true; break; } } catch { /* waiting */ }
      await new Promise((r) => setTimeout(r, 500));
    }
    assert.ok(ready, "test server started");
    const values = { requestId: randomUUID(), name: "Local SMTP test", phone: "+79990000001", email: "reply@example.invalid", productName: "Доска пола 36 × 136 × 6000", volume: "2", volumeUnit: "m3", comment: "Тестовое письмо <b>без HTML-инъекции</b>", source };
    const post = (body: typeof values) => fetch("http://127.0.0.1:3102/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const response = await post(values);
    assert.equal(response.status, 201);
    const result = await response.json() as { id: number; ok: boolean };
    assert.equal(result.ok, true);
    const [row] = await db.select().from(leads).where(eq(leads.id, result.id));
    assert.equal(row.emailStatus, "sent"); assert.ok(row.emailedAt);
    assert.equal(row.volumeUnit, "m3");
    assert.equal(messages.length, 1);
    assert.match(messages[0].recipient, /mikhail\.denikin@gmail\.com/);
    assert.match(messages[0].content, /Reply-To: reply@example.invalid/);
    assert.equal((await post(values)).status, 200);
    assert.equal(messages.length, 1, "retry with same requestId sends no second message");
    reject = true;
    const failure = await post({ ...values, requestId: randomUUID() });
    assert.equal(failure.status, 201, "lead persists despite failed mail");
    const failedId = (await failure.json() as { id: number }).id;
    const [failed] = await db.select().from(leads).where(eq(leads.id, failedId));
    assert.equal(failed.emailStatus, "failed");
    assert.ok(failed.emailError);
    console.log("PASS: SMTP accepted at required recipient; reply-to and units present; duplicate request suppressed; failed SMTP preserves lead. No external emails sent.");
  } finally {
    server.kill("SIGTERM");
    await new Promise((r) => setTimeout(r, 750));
    await db.delete(leads).where(eq(leads.source, source));
    smtp.close();
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; smtp.close(); }).finally(() => pool.end());
