import { sql } from "drizzle-orm";
import { db } from "@/db";

export const dynamic = "force-dynamic";

/**
 * Проверка работоспособности. Сайт умеет работать без PostgreSQL
 * (каталог из кода, заявки в локальный файл), поэтому недоступная база
 * не считается ошибкой — она лишь отражается в ответе.
 */
export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, database: "connected" });
  } catch {
    return Response.json({ ok: true, database: "unavailable", mode: "file" });
  }
}
