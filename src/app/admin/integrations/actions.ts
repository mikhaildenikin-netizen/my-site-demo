"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { isAdmin } from "@/lib/admin";
import { validGoogleId, validYandexId } from "@/lib/integrations";
import { notifyLead } from "@/lib/mail";

export async function saveAnalytics(form: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const yandexId = String(form.get("yandexId") ?? "").trim();
  const googleId = String(form.get("googleId") ?? "").trim().toUpperCase();
  if ((yandexId && !validYandexId(yandexId)) || (googleId && !validGoogleId(googleId))) redirect("/admin/integrations?error=invalid");
  try {
    await db.insert(siteSettings).values({ key: "analytics", value: { yandexId, googleId } })
      .onConflictDoUpdate({ target: siteSettings.key, set: { value: { yandexId, googleId }, updatedAt: new Date() } });
  } catch { redirect("/admin/integrations?error=database"); }
  revalidatePath("/admin/integrations");
  redirect("/admin/integrations?saved=1");
}
export async function retryLeadEmail(form: FormData) {
  if (!(await isAdmin())) redirect("/admin/login");
  const id = Number(form.get("id"));
  const mode = form.get("mode") === "file" ? "file" : "db";
  if (!Number.isInteger(id) || id <= 0) return;
  try { await notifyLead(id, mode); } catch { /* keep stored lead */ }
  revalidatePath("/admin");
}
