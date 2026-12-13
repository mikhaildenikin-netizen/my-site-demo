import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import { priceDate, priceSources, roundMoney, sourcePricePerM3 } from "@/lib/pricing";
import { specificationNote } from "@/lib/specification";

export const metadata: Metadata = {
  alternates: { canonical: "/prices" }, title: "Временный прайс — источники цен во Владимире", description: "Как рассчитаны цены Лесного двора: открытые прайсы поставщиков во Владимире минус 10%. Источники, размеры аналогов и дата проверки." };
export default function PricesPage() {
  return <>
    <section className="bg-pine-950 py-14 text-cream"><div className="container-x"><Link href="/catalog?view=price" className="inline-flex items-center gap-2 text-sm text-cream/60"><ArrowLeft className="h-4 w-4" /> К прайсу</Link><p className="eyebrow mt-7 text-oak-300">Прозрачный расчёт · {priceDate()}</p><h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-5xl">Цены Владимира.<br />Наш ориентир — на 10% ниже.</h1><p className="mt-5 max-w-2xl text-sm leading-relaxed text-cream/65">Это временный прайс, а не окончательная оферта. Мы взяли опубликованные цены отдельных местных поставщиков, привели их к одной единице и применили скидку 10%. Доставка в расчёт не входит.</p></div></section>
    <section className="py-12"><div className="container-x">
      <div className="grid gap-4 md:grid-cols-3">{[
        ["01", "Сравнимые единицы", "Цена за упаковку делится на число досок, затем на объём одной доски по размерам поставщика. Получаем ориентир в ₽/м³."],
        ["02", "Ровно −10%", "Ориентир × 0,90 = наш временный прайс. Для м² используем толщину нашей доски; для штуки — её объём. Денежные суммы округляются до копеек."],
        ["03", "Аналоги помечены", "Если сечение, длина или сорт отличаются, используем объёмный пересчёт ближайшего аналога. Это не прямое сравнение одинаковых товаров и не средняя цена города."],
      ].map(([n,t,d]) => <div key={n} className="rounded-3xl border border-pine-900/10 bg-white p-6"><span className="font-display text-2xl text-oak-600">{n}</span><h2 className="mt-3 text-lg font-semibold">{t}</h2><p className="mt-2 text-sm leading-relaxed text-pine-900/65">{d}</p></div>)}</div>
      <h2 className="mt-12 font-display text-3xl font-semibold">Источники цен</h2><p className="mt-3 text-sm text-pine-900/60">Дата проверки — {priceDate()}. Сайты поставщиков могут менять цены; наличие не подтверждалось звонком. Для расчёта использованы именно перечисленные значения.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{priceSources.map((source) => <article id={source.id} key={source.id} className="scroll-mt-28 rounded-3xl border border-pine-900/10 bg-white p-6">
        <p className="text-xs text-oak-700">{source.supplier}</p><h3 className="mt-2 text-lg font-semibold">{source.title}</h3>
        <p className="mt-3 text-sm">В прайсе: <strong>{formatPrice(source.price)} ₽ / {source.unit}</strong>{source.packSize > 1 ? ` (${source.packSize} шт.)` : ""}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-cream p-4 text-xs"><div><p className="text-pine-900/55">Ориентир / м³</p><p className="mt-1 text-base font-semibold">{formatPrice(sourcePricePerM3(source))} ₽</p></div><div><p className="text-pine-900/55">Минус 10% / м³</p><p className="mt-1 text-base font-semibold text-pine-800">{formatPrice(roundMoney(sourcePricePerM3(source) * .9))} ₽</p></div></div>
        {source.note ? <p className="mt-3 text-xs leading-relaxed text-pine-900/55">{source.note}</p> : null}
        <a href={source.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pine-800 underline underline-offset-4">Открыть прайс поставщика <ExternalLink className="h-3.5 w-3.5" /></a>
      </article>)}</div>
      <aside className="mt-8 rounded-3xl border border-oak-300/50 bg-oak-100/60 p-6"><h2 className="flex items-center gap-2 font-semibold"><Info className="h-5 w-5" /> Условия спецификации</h2><p className="mt-3 text-sm leading-relaxed">{specificationNote}</p><p className="mt-2 text-sm leading-relaxed text-pine-900/65">Рукописные числа перенесены как шт./м³. Например, для 36 × 136 × 6000 указано 34,04. Расчёт по геометрии даёт почти то же число; небольшая разница связана с округлением. Целую партию всегда округляем вверх по количеству досок. Для категории С без определённого размера цена — по запросу.</p></aside>
      <Link href="/catalog?view=price" className="btn-dark mt-7">Смотреть полный прайс</Link>
    </div></section>
  </>;
}
