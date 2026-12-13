"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Download, Info } from "lucide-react";
import type { Product } from "@/db/schema";
import { formatPrice, formatDimensions } from "@/lib/catalog";
import { boardVolume, getUnitPrice, priceDate, unitLabels, type PriceUnit } from "@/lib/pricing";

export function PriceTable({ products }: { products: Product[] }) {
  const [unit, setUnit] = useState<PriceUnit>("m3");
  return <div className="overflow-hidden rounded-3xl border border-pine-900/10 bg-white shadow-card">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-pine-900/10 bg-pine-50/60 px-5 py-5 sm:px-7">
      <div><p className="eyebrow text-oak-600">Временный прайс · {priceDate()}</p><p className="mt-1 text-sm text-pine-900/65">Ориентир во Владимире <span className="font-semibold text-pine-950">минус 10%</span></p></div>
      <div className="flex gap-1 rounded-full border border-pine-900/15 bg-white p-1" aria-label="Единица цены">
        {(["m2", "m3", "piece"] as const).map((value) => <button key={value} type="button" aria-pressed={unit === value} onClick={() => setUnit(value)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${unit === value ? "bg-pine-900 text-cream" : "text-pine-900/65 hover:bg-pine-50"}`}>₽ / {unitLabels[value]}</button>)}
      </div>
    </div>
    <p className="border-b border-pine-900/10 bg-cream/60 px-5 py-3 text-[11px] text-pine-900/55 sm:hidden">Проведите по таблице влево, чтобы увидеть количество досок и цены →</p>
    <div className="overflow-x-auto" tabIndex={0} aria-label="Таблица прайса с горизонтальной прокруткой">
      <table className="w-full min-w-[820px] border-collapse text-left text-sm">
        <caption className="sr-only">Размеры, длины, количество досок в кубометре и временные цены</caption>
        <thead><tr className="bg-cream text-[10px] uppercase tracking-[0.1em] text-pine-900/55">
          <th scope="col" className="px-5 py-4">Продукция / сечение</th><th scope="col" className="px-3 py-4">Сорт</th><th scope="col" className="px-3 py-4">Длина, м</th><th scope="col" className="px-3 py-4 text-right">Досок в 1 м³</th><th scope="col" className="px-3 py-4 text-right">Ориентир, ₽/{unitLabels[unit]}</th><th scope="col" className="px-4 py-4 text-right text-pine-900">Наш прайс, ₽/{unitLabels[unit]}</th><th scope="col" className="px-5 py-4"><span className="sr-only">Подробнее</span></th>
        </tr></thead>
        <tbody>{products.map((product) => {
          const length = product.lengthOptions[0] ?? 0;
          const volume = boardVolume(product, length);
          const pieces = product.piecesPerM3 ?? (volume > 0 ? 1 / volume : null);
          return <tr key={product.slug} className="border-t border-pine-900/8 transition hover:bg-cream/60">
            <td className="px-5 py-4"><Link href={`/catalog/${product.slug}`} className="font-medium text-pine-950 hover:text-oak-700">{product.profile}</Link><p className="mt-1 text-xs text-pine-900/60">{formatDimensions(product.thicknessMm, product.widthMm)}{product.fromSpecification ? " · по спецификации" : " · другой размер"}</p></td>
            <td className="px-3 py-4"><span className="rounded-full bg-pine-50 px-2.5 py-1 text-xs font-semibold text-pine-800">{product.grade}</span></td>
            <td className="whitespace-nowrap px-3 py-4 text-pine-900/70">{product.lengthOptions.length ? product.lengthOptions.map((n) => formatPrice(n / 1000)).join(" / ") : "Уточняется"}</td>
            <td className="px-3 py-4 text-right tabular-nums">{pieces ? formatPrice(pieces) : "—"}{!product.piecesPerM3 && pieces ? <span className="block text-[10px] text-pine-900/40">расчёт, {length / 1000} м</span> : null}</td>
            <td className="whitespace-nowrap px-3 py-4 text-right tabular-nums text-pine-900/50">{product.priceOnRequest ? "—" : formatPrice(getUnitPrice(product, unit, true))}<span className="block text-[10px]">{product.priceBasis?.isAnalogue ? "по аналогу" : ""}</span></td>
            <td className="whitespace-nowrap px-4 py-4 text-right"><span className="text-base font-semibold tabular-nums text-pine-950">{product.priceOnRequest ? "По запросу" : formatPrice(getUnitPrice(product, unit))}</span>{!product.priceOnRequest ? <span className="ml-2 rounded-full bg-oak-100 px-2 py-1 text-[10px] font-bold text-oak-700">−10%</span> : null}</td>
            <td className="px-5 py-4"><Link href={`/catalog/${product.slug}`} aria-label={`Подробнее: ${product.name}`} className="grid h-9 w-9 place-items-center rounded-full border border-pine-900/15 text-pine-800 hover:bg-pine-900 hover:text-cream"><ArrowUpRight className="h-4 w-4" /></Link></td>
          </tr>;
        })}</tbody>
      </table>
    </div>
    <div className="space-y-3 border-t border-pine-900/10 bg-cream/70 px-5 py-5 text-xs leading-relaxed text-pine-900/60 sm:px-7">
      <p className="flex gap-2"><Info className="mt-0.5 h-4 w-4 shrink-0 text-oak-600" />Дробное число досок в кубе — расчётное соотношение, не комплектация упаковки. Для нескольких длин цена за штуку и расчёт шт./м³ показаны по первой длине. Площадь — по габаритной ширине; рабочая ширина профиля уточняется.</p>
      <div className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/prices" className="font-semibold text-pine-900 underline underline-offset-4">Источники и методика расчёта</Link><a href="/api/pricelist" className="inline-flex items-center gap-2 font-semibold text-pine-900"><Download className="h-4 w-4" /> Скачать прайс CSV</a></div>
    </div>
  </div>;
}
