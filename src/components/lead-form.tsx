"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics-client";
import { site } from "@/lib/site";

type Props = {
  source: string; productName?: string; productSlug?: string;
  products?: { slug: string; name: string }[];
  variant?: "light" | "dark"; compact?: boolean;
  title?: string; description?: string; submitLabel?: string;
};
export function LeadForm({ source, productName, productSlug, products = [], variant = "light", compact = false,
  title = "Получить прайс и расчёт", description = "Оставьте контакты и нужный объём. Подтвердим размеры, сортность и стоимость партии.", submitLabel = "Отправить заявку" }: Props) {
  const [state, setState] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(productSlug ?? "");
  const requestId = useRef<string | null>(null);
  const busy = useRef(false);
  const dark = variant === "dark";
  const field = `field ${dark ? "!bg-pine-950/40 !border-cream/20 !text-cream placeholder:!text-cream/35" : ""}`;
  const label = `field-label ${dark ? "!text-cream/55" : ""}`;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const phone = String(values.get("phone") ?? "");
    if (phone.replace(/\D/g, "").length < 10) { setState("error"); setError("Укажите полный номер телефона"); return; }
    busy.current = true; setState("loading"); setError("");
    requestId.current ||= globalThis.crypto?.randomUUID?.() ?? null;
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        requestId: requestId.current, name: values.get("name"), phone, email: values.get("email"), city: values.get("city"),
        volume: values.get("volume"), volumeUnit: values.get("volumeUnit"), comment: values.get("comment"),
        productSlug: selected || productSlug || null,
        productName: products.find((p) => p.slug === selected)?.name ?? productName ?? null,
        source, website: values.get("website"),
      }) });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error ?? "Не удалось отправить заявку");
      // Цель только после успешного сохранения на сервере, без персональных данных.
      trackEvent("lead_submit", { form: source, product: selected || productSlug || "selection" });
      setState("success"); form.reset(); setSelected(productSlug ?? ""); requestId.current = null;
    } catch (e) { setState("error"); setError(e instanceof Error ? e.message : "Ошибка отправки"); }
    finally { busy.current = false; }
  }

  if (state === "success") return <div role="status" className={`rounded-3xl border p-8 text-center ${dark ? "border-oak-300/30 bg-white/5 text-cream" : "border-pine-900/10 bg-white"}`}>
    <CheckCircle2 className="mx-auto h-12 w-12 text-oak-400" /><h3 className="mt-4 font-display text-2xl font-semibold">Заявка принята</h3><p className={`mt-3 text-sm leading-relaxed ${dark ? "text-cream/65" : "text-pine-900/65"}`}>Ваш запрос сохранён. Свяжемся с вами, чтобы уточнить размеры, количество и окончательную стоимость.</p><button type="button" className="mt-5 text-sm font-semibold underline underline-offset-4" onClick={() => setState("idle")}>Отправить ещё одну заявку</button>
  </div>;

  return <form onSubmit={submit} className={`rounded-3xl border p-6 sm:p-8 ${dark ? "border-cream/15 bg-white/[0.04] text-cream" : "border-pine-900/10 bg-white text-ink shadow-card"}`}>
    <h3 className="font-display text-2xl font-semibold">{title}</h3>{!compact ? <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-cream/60" : "text-pine-900/60"}`}>{description}</p> : null}
    {productName ? <p className={`mt-4 rounded-xl px-3 py-2 text-xs font-semibold ${dark ? "bg-oak-300/15 text-oak-200" : "bg-oak-100 text-oak-700"}`}>{productName}</p> : null}
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label><span className={label}>Имя *</span><input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Как к вам обращаться" className={field} /></label>
      <label><span className={label}>Телефон *</span><input name="phone" required type="tel" inputMode="tel" maxLength={22} autoComplete="tel" placeholder="+7 (___) ___-__-__" className={field} /></label>
      <label><span className={label}>Email для ответа</span><input name="email" type="email" autoComplete="email" maxLength={160} placeholder="mail@example.ru" className={field} /></label>
      <label><span className={label}>Город</span><input name="city" maxLength={120} autoComplete="address-level2" placeholder="Владимир / область" className={field} /></label>
      {products.length && !productSlug ? <label className="sm:col-span-2"><span className={label}>Продукция</span><select value={selected} onChange={(e) => setSelected(e.target.value)} className={field}><option value="" className="text-ink">Нужен подбор / несколько позиций</option>{products.map((p) => <option key={p.slug} value={p.slug} className="text-ink">{p.name}</option>)}</select></label> : null}
      <label><span className={label}>Количество</span><input name="volume" inputMode="decimal" maxLength={80} placeholder="Например, 2" className={field} /></label>
      <label><span className={label}>Единица</span><select name="volumeUnit" defaultValue="m3" className={field}><option value="m3" className="text-ink">м³ — кубометры</option><option value="m2" className="text-ink">м² — площадь</option><option value="piece" className="text-ink">шт. — доски</option></select></label>
      <label className="sm:col-span-2"><span className={label}>Комментарий</span><textarea name="comment" rows={compact ? 2 : 3} maxLength={2000} placeholder="Размер, длина, желаемый сорт, доставка" className={`${field} resize-none`} /></label>
    </div>
    <div aria-hidden="true" className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {state === "error" ? <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}. Телефон: {site.phone}</p> : null}
    <button type="submit" disabled={state === "loading"} className="btn-primary mt-5 w-full">{state === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" />Отправляем…</> : submitLabel}</button>
    <p className={`mt-3 flex gap-2 text-[11px] leading-relaxed ${dark ? "text-cream/45" : "text-pine-900/50"}`}><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span>Отправляя заявку, вы соглашаетесь с <Link href="/privacy" className="underline underline-offset-2">обработкой персональных данных</Link> для связи по заказу.</span></p>
  </form>;
}
