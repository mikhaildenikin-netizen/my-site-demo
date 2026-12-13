"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator as CalculatorIcon, Info, ArrowRight } from "lucide-react";
import { categoryName, formatPrice } from "@/lib/catalog";
import { calculateBoards, type CalcProduct } from "@/lib/calculation";
import { unitLabels, type PriceUnit } from "@/lib/pricing";
import { trackEvent } from "@/lib/analytics-client";
export type { CalcProduct } from "@/lib/calculation";

export function Calculator({ items, initialSlug }: { items: CalcProduct[]; initialSlug?: string }) {
  const eligible = items.filter((p) => !p.priceOnRequest && p.lengthOptions.length && p.thicknessMm > 0);
  const [slug, setSlug] = useState(eligible.find((p) => p.slug === initialSlug)?.slug ?? eligible[0]?.slug ?? "");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState<PriceUnit>("m3");
  const [reserve, setReserve] = useState("0");
  const product = eligible.find((p) => p.slug === slug) ?? eligible[0];
  const [length, setLength] = useState(product?.lengthOptions[0] ?? 6000);
  const validLength = product?.lengthOptions.includes(length) ? length : product?.lengthOptions[0] ?? 0;
  const result = useMemo(() => product ? calculateBoards(product, Number(quantity.replace(",", ".")), unit, validLength, Number(reserve)) : null, [product, quantity, unit, validLength, reserve]);
  if (!product) return <p>Нет позиций с подтверждёнными размерами для расчёта.</p>;
  return <div className="overflow-hidden rounded-3xl border border-pine-900/10 bg-white shadow-card"><div className="grid lg:grid-cols-[1.05fr_.95fr]">
    <div className="p-6 sm:p-8"><p className="eyebrow flex items-center gap-2 text-oak-600"><CalculatorIcon className="h-4 w-4" />Калькулятор партии</p><h3 className="mt-3 font-display text-2xl font-semibold">Из метров и кубов — в доски</h3>
      <div className="mt-6 space-y-4">
        <label className="block"><span className="field-label">Продукция</span><select className="field" value={slug} onChange={(e) => setSlug(e.target.value)}>{eligible.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
        <div className="flex gap-1 rounded-xl bg-cream p-1" aria-label="Единица количества">{(["m3", "m2", "piece"] as const).map((value) => <button type="button" key={value} aria-pressed={unit === value} onClick={() => setUnit(value)} className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold ${unit === value ? "bg-pine-900 text-cream" : "text-pine-900/60"}`}>{value === "m3" ? "Кубометры" : value === "m2" ? "Площадь" : "Штуки"} · {unitLabels[value]}</button>)}</div>
        <div className="grid grid-cols-2 gap-4"><label><span className="field-label">Количество, {unitLabels[unit]}</span><input className="field" inputMode="decimal" value={quantity} onChange={(e) => setQuantity(e.target.value)} /></label><label><span className="field-label">Длина доски</span><select className="field" value={validLength} onChange={(e) => setLength(Number(e.target.value))}>{product.lengthOptions.map((n) => <option key={n} value={n}>{n / 1000} м</option>)}</select></label></div>
        <label className="block"><span className="field-label">Запас на подрезку</span><select className="field" value={reserve} onChange={(e) => setReserve(e.target.value)}>{[0,5,10,15,20].map((n) => <option key={n} value={n}>{n}%{n === 0 ? " — без запаса" : ""}</option>)}</select></label>
      </div>
      <p className="mt-5 flex gap-2 text-xs leading-relaxed text-pine-900/55"><Info className="mt-0.5 h-4 w-4 shrink-0" />Считаем по указанной ширине и точным габаритам. Рабочая ширина не подтверждена, поэтому результат в м² — не готовая площадь покрытия. Количество округляем вверх до целых досок.</p>
    </div>
    <div className="bg-pine-950 p-6 text-cream sm:p-8"><p className="eyebrow text-oak-300">{categoryName(product.category)}</p><p className="mt-2 text-xs text-cream/55">{formatPrice(product.thicknessMm)} × {product.widthMm} мм · {validLength / 1000} м</p>
      {result ? <><p className="mt-7 font-display text-4xl font-semibold">{formatPrice(result.total)} ₽</p><p className="mt-2 text-xs text-cream/55">За {formatPrice(result.boards)} целых досок · предварительно</p><p className="mt-3 text-sm text-oak-200">На {formatPrice(result.saving)} ₽ ниже выбранного ориентира</p>
        <dl className="mt-6 grid grid-cols-2 gap-3">{[
          ["К отгрузке", `${formatPrice(result.boards)} шт.`], ["Объём партии", `${result.volume.toLocaleString("ru-RU", { maximumFractionDigits: 4 })} м³`],
          ["Площадь по габаритам", `${formatPrice(result.area)} м²`], ["Досок в 1 м³", `${formatPrice(product.piecesPerM3 ?? result.geometricPiecesPerM3)} шт.`],
        ].map(([name,val]) => <div key={name} className="rounded-2xl border border-cream/12 bg-white/5 p-4"><dt className="text-[10px] uppercase tracking-wider text-cream/45">{name}</dt><dd className="mt-2 text-lg font-semibold">{val}</dd></div>)}</dl>
        <Link href={`/catalog/${product.slug}#lead`} onClick={() => trackEvent("calculator_request", { product: product.slug })} className="btn-primary mt-6 w-full">Уточнить расчёт<ArrowRight className="h-4 w-4" /></Link><p className="mt-3 text-[11px] leading-relaxed text-cream/45">Цена без доставки. Источник расчёта и условия сортности указаны в карточке товара.</p>
      </> : <p role="status" className="mt-10 text-sm text-cream/65">Введите положительное число, чтобы рассчитать партию.</p>}
    </div>
  </div></div>;
}
