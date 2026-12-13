import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import { sql } from "drizzle-orm";
import { db, pool } from "../src/db";

async function main() {
  await mkdir(".data/backups", { recursive: true });
  const snapshot = {
    createdAt: new Date().toISOString(),
    products: (await db.execute(sql`select * from products`)).rows,
    leads: (await db.execute(sql`select * from leads`)).rows,
  };
  await writeFile(`.data/backups/before-specification-${Date.now()}.json`, JSON.stringify(snapshot, null, 2), { mode: 0o600 });
  console.log(`Backup saved privately: ${snapshot.products.length} products, ${snapshot.leads.length} leads`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => pool.end());
