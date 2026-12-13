import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { createLead } from "@/lib/leads-store";
import { notifyLead } from "@/lib/mail";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
function clean(value: unknown, max: number): string | null {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null;
}
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid request");
    body = value as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }
  const name = clean(body.name, 120);
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 160);
  if (!name || name.length < 2) return NextResponse.json({ ok: false, error: "Укажите имя" }, { status: 400 });
  if (!phone || !/^\+?[\d ()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 10 || phone.replace(/\D/g, "").length > 15) {
    return NextResponse.json({ ok: false, error: "Укажите корректный телефон" }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: "Проверьте email" }, { status: 400 });
  if (body.website) return NextResponse.json({ ok: false, error: "Не удалось отправить заявку" }, { status: 400 });
  const candidate = typeof body.requestId === "string" ? body.requestId : "";
  const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(candidate) ? candidate : randomUUID();
  try {
    const result = await createLead({
      requestId, name, phone, email, city: clean(body.city, 120),
      productSlug: clean(body.productSlug, 120), productName: clean(body.productName, 180),
      volume: clean(body.volume, 80), volumeUnit: ["m2", "m3", "piece"].includes(String(body.volumeUnit)) ? String(body.volumeUnit) : "m2",
      comment: clean(body.comment, 2000), source: clean(body.source, 60) ?? "site",
    });
    // Сохранение важнее уведомления: почтовая ошибка не заставит клиента создавать дубль.
    if (result.isNew) {
      try { await notifyLead(result.id, result.mode); }
      catch { console.error("Email deferred; lead retained", { id: result.id }); }
    }
    return NextResponse.json({ ok: true, id: result.id }, { status: result.isNew ? 201 : 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Не удалось сохранить заявку. Позвоните нам или повторите позже." }, { status: 500 });
  }
}
