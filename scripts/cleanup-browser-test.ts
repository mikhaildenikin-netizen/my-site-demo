import "dotenv/config";
import { eq } from "drizzle-orm";
import { db, pool } from "../src/db";
import { leads } from "../src/db/schema";
db.delete(leads).where(eq(leads.source, "browser-integration-test"))
  .then(() => console.log("Browser test leads removed; real leads untouched"))
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => pool.end());
