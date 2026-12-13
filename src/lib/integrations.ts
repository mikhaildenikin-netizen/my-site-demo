import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings, type AnalyticsSettings } from "@/db/schema";

export const validYandexId = (value: string) => /^\d{1,12}$/.test(value) && Number(value) > 0;
export const validGoogleId = (value: string) => /^G-[A-Z0-9]{4,20}$/.test(value);
export async function getAnalyticsSettings(): Promise<AnalyticsSettings> {
  let stored: AnalyticsSettings = { yandexId: "", googleId: "" };
  try {
    const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, "analytics")).limit(1);
    if (row) stored = row.value;
  } catch { /* До миграции/в локальном режиме доступны значения из окружения. */ }
  const yandexId = (process.env.YANDEX_METRIKA_ID?.trim() || process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim() || stored.yandexId || "").trim();
  const googleId = (process.env.GOOGLE_ANALYTICS_ID?.trim() || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || stored.googleId || "").trim().toUpperCase();
  return { yandexId: validYandexId(yandexId) ? yandexId : "", googleId: validGoogleId(googleId) ? googleId : "" };
}
