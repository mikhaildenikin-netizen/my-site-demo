import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const DEFAULT_DATABASE_URL = "postgresql://postgres:postgres@127.0.0.1:5432/app_db";
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  // Без .env приложение не падает: каталог берётся из кода, заявки — из локального файла.
  console.warn("DATABASE_URL не задан — используется локальный адрес по умолчанию");
}

const connectionString = databaseUrl ?? DEFAULT_DATABASE_URL;

// В serverless-окружении каждый экземпляр функции создаёт свой пул.
// Небольшой лимит защищает бесплатный тариф управляемой базы от исчерпания соединений.
const isServerless = Boolean(process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME);
const maxConnections = Number(process.env.PG_POOL_MAX ?? (isServerless ? 3 : 10));

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString,
    max: Number.isFinite(maxConnections) && maxConnections > 0 ? maxConnections : 3,
    connectionTimeoutMillis: 8000,
    idleTimeoutMillis: isServerless ? 10_000 : 30_000,
    // sslmode=require в строке подключения уже включает TLS с проверкой сертификата.
    keepAlive: true,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
