import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { and, desc, eq, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { leads, type Lead, type NewLead } from "@/db/schema";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");
export type LeadsMode = "db" | "file";
let queue: Promise<unknown> = Promise.resolve();
function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task, task);
  queue = result.catch(() => undefined);
  return result;
}
let warnedAboutRead = false;
let fileStoreBroken = false;

async function readFileLeads(): Promise<Lead[]> {
  try {
    const parsed: unknown = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
    if (!Array.isArray(parsed)) throw new Error("Invalid local lead store");
    return (parsed as Lead[]).map((item) => ({
      ...item,
      requestId: item.requestId ?? `local-${item.id}`,
      volumeUnit: item.volumeUnit ?? "m2",
      emailStatus: item.emailStatus ?? "pending",
      emailError: item.emailError ?? null,
      emailedAt: item.emailedAt ? new Date(item.emailedAt) : null,
      createdAt: new Date(item.createdAt),
    }));
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT" && !warnedAboutRead) {
      warnedAboutRead = true;
      // На хостинге диск обычно только для чтения: это ожидаемо, если база не настроена.
      console.warn("Локальное файловое хранилище недоступно для чтения", { code: code ?? "UNKNOWN" });
    }
    return [];
  }
}

async function writeFileLeads(list: Lead[]) {
  if (fileStoreBroken) {
    throw new Error("Файловое хранилище недоступно");
  }
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${DATA_FILE}.${randomUUID()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(list, null, 2), { mode: 0o600 });
    await fs.rename(tmp, DATA_FILE);
  } catch (error) {
    fileStoreBroken = true;
    console.error("Локальное файловое хранилище недоступно для записи", {
      code: (error as NodeJS.ErrnoException).code ?? "UNKNOWN",
    });
    throw new Error("Файловое хранилище недоступно: требуется DATABASE_URL");
  }
}

/** Диагностика для /admin: где сейчас хранятся заявки. */
export function fileStoreAvailable(): boolean {
  return !fileStoreBroken;
}
export async function listLeads(limit = 300): Promise<{ leads: Lead[]; mode: LeadsMode }> {
  try {
    return { leads: await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(limit), mode: "db" };
  } catch {
    const rows = await readFileLeads();
    rows.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return { leads: rows.slice(0, limit), mode: "file" };
  }
}
export async function createLead(values: NewLead): Promise<{ id: number; mode: LeadsMode; lead: Lead; isNew: boolean }> {
  const requestId = values.requestId ?? randomUUID();
  try {
    const [row] = await db.insert(leads).values({ ...values, requestId }).onConflictDoNothing({ target: leads.requestId }).returning();
    if (row) return { id: row.id, lead: row, mode: "db", isNew: true };
    const [existing] = await db.select().from(leads).where(eq(leads.requestId, requestId)).limit(1);
    if (!existing) throw new Error("Lead persistence failed");
    return { id: existing.id, lead: existing, mode: "db", isNew: false };
  } catch {
    return enqueue(async () => {
      const rows = await readFileLeads();
      const existing = rows.find((row) => row.requestId === requestId);
      if (existing) return { id: existing.id, lead: existing, mode: "file" as const, isNew: false };
      const lead: Lead = {
        id: rows.reduce((max, item) => Math.max(max, item.id), 0) + 1,
        requestId, name: values.name, phone: values.phone,
        email: values.email ?? null, city: values.city ?? null,
        productSlug: values.productSlug ?? null, productName: values.productName ?? null,
        volume: values.volume ?? null, volumeUnit: values.volumeUnit ?? "m2",
        comment: values.comment ?? null, source: values.source ?? "site", status: "new",
        emailStatus: "pending", emailError: null, emailedAt: null, createdAt: new Date(),
      };
      await writeFileLeads([lead, ...rows]);
      return { id: lead.id, lead, mode: "file" as const, isNew: true };
    });
  }
}
export async function getLead(id: number, mode: LeadsMode): Promise<Lead | null> {
  if (mode === "file") return (await readFileLeads()).find((item) => item.id === id) ?? null;
  const [row] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  return row ?? null;
}
export async function setLeadStatus(id: number, status: string) {
  try { await db.update(leads).set({ status }).where(eq(leads.id, id)); return; } catch { /* local demo */ }
  await enqueue(async () => {
    await writeFileLeads((await readFileLeads()).map((row) => row.id === id ? { ...row, status } : row));
  });
}
export async function removeLead(id: number) {
  try { await db.delete(leads).where(eq(leads.id, id)); return; } catch { /* local demo */ }
  await enqueue(async () => { await writeFileLeads((await readFileLeads()).filter((row) => row.id !== id)); });
}
export async function claimLeadEmail(id: number, mode: LeadsMode): Promise<boolean> {
  if (mode === "db") {
    const rows = await db.update(leads).set({ emailStatus: "sending", emailError: null })
      .where(and(eq(leads.id, id), notInArray(leads.emailStatus, ["sent", "sending"])))
      .returning({ id: leads.id });
    return rows.length > 0;
  }
  return enqueue(async () => {
    const rows = await readFileLeads();
    const row = rows.find((item) => item.id === id);
    if (!row || ["sent", "sending"].includes(row.emailStatus)) return false;
    row.emailStatus = "sending";
    row.emailError = null;
    await writeFileLeads(rows);
    return true;
  });
}
export async function setLeadEmailResult(id: number, mode: LeadsMode, emailStatus: string, emailError: string | null = null) {
  const values = { emailStatus, emailError, emailedAt: emailStatus === "sent" ? new Date() : null };
  if (mode === "db") {
    await db.update(leads).set(values).where(eq(leads.id, id));
  } else {
    await enqueue(async () => { await writeFileLeads((await readFileLeads()).map((row) => row.id === id ? { ...row, ...values } : row)); });
  }
}
