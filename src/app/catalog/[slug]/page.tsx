import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ExternalLink, Phone, Package, Ruler } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ProductCard } from "@/components/product-card";
import { categoryName, formatDimensions, formatPrice } from "@/lib/catalog";
import { getProductBySlug, getProducts } from "@/lib/products";
import { boardVolume, getUnitPrice, priceDate, sourceById } from "@/lib/pricing";
import { specificationNote } from "@/lib/specification";
import { site } from "@/lib/site";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return { title: "Позиция не найдена", robots: { index: false } };
  return { alternates: { canonical: `/catalog/${product.slug}` }, title: `${product.name} — ${product.priceOnRequest ? "по запросу" : `${formatPrice(product.pricePerM2)} ₽/м²`}`, description: `${product.subtitle}. Временный прайс во Владимире. ${product.priceOnRequest ? "Размеры и стоимость уточняются." : "Открытый прайс поставщика минус 10%."}` };
}
export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = (await getProducts(product.category)).filter((p) => p.slug !== product.slug).slice(0, 3);
  const source = product.priceBasis ? sourceById(product.priceBasis.sourceId) : undefined;
  const length = product.lengthOptions[0] ?? 0;
  const volume = boardVolume(product, length);
  const specs = [
    ["Сечение", formatDimensions(product.thicknessMm, product.widthMm)],
    ["Длины", product.lengthOptions.length ? `${product.lengthOptions.map((n) => formatPrice(n / 1000)).join(" / ")} м` : "По согласованию"],
    ["Сорт", product.grade === "АВ" ? "А–В" : product.grade], ["Порода", product.species],
    ["Досок в 1 м³", product.piecesPerM3 ? `${formatPrice(product.piecesPerM3)} шт. · по спецификации` : volume > 0 ? `${formatPrice(1 / volume)} шт. · расчёт для ${length / 1000} м` : "После уточнения размера"],
    ["Объём одной доски", volume > 0 ? `${volume.toLocaleString("ru-RU", { maximumFractionDigits: 6 })} м³ · длина ${length / 1000} м` : "Уточняется"],
    ["Упаковка", product.packaging ?? "Уточняется при заказе"], ["Влажность", product.moisture],
  ];
  return <>
    <section className="bg-sand/45 py-7 sm:py-10"><div className="container-x">
      <nav className="flex flex-wrap gap-2 text-xs text-pine-900/50"><Link href="/">Главная</Link><span>/</span><Link href="/catalog">Каталог</Link><span>/</span><Link href={`/catalog?category=${product.category}`}>{categoryName(product.category)}</Link></nav>
      <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pine-900/10 bg-sand"><Image src={product.imageUrl} alt={product.profile} fill priority sizes="(max-width:1024px) 100vw, 52vw" className="object-cover" /><span className="absolute left-4 top-4 rounded-full bg-pine-950/90 px-3 py-1.5 text-xs font-semibold text-cream">{product.fromSpecification ? "Из спецификации поставщика" : "Дополнительный ассортимент"}</span></div>
          <p className="mt-2 text-[11px] text-pine-900/45">Иллюстрация профиля. Фото конкретной партии — по запросу.</p>
          <div className="mt-5 overflow-hidden rounded-3xl border border-pine-900/10 bg-white"><h2 className="flex items-center gap-2 border-b border-pine-900/10 px-6 py-5 font-display text-2xl font-semibold"><Ruler className="h-5 w-5 text-oak-600" />Размеры и объём</h2><dl className="divide-y divide-pine-900/8">{specs.map(([label, val]) => <div key={label} className="flex justify-between gap-4 px-6 py-3.5 text-sm"><dt className="text-pine-900/60">{label}</dt><dd className="max-w-[65%] text-right font-medium">{val}</dd></div>)}</dl></div>
          {product.fromSpecification ? <aside className="mt-5 rounded-2xl border border-oak-300/50 bg-oak-100/70 p-5"><h2 className="flex items-center gap-2 text-sm font-semibold"><Package className="h-4 w-4" />Условия поставщика</h2><p className="mt-2 text-xs leading-relaxed text-pine-900/75">{specificationNote}</p></aside> : null}
        </div>
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow text-oak-600">{categoryName(product.category)}</p><h1 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-sm text-pine-900/60">{product.subtitle}</p>
          <div className="mt-6 rounded-3xl border border-pine-900/10 bg-white p-6 shadow-card">
            <p className="eyebrow text-pine-900/50">Временный прайс · {priceDate()}</p>
            {product.priceOnRequest ? <><p className="mt-4 font-display text-3xl font-semibold">Цена по запросу</p><p className="mt-2 text-sm text-pine-900/60">Нужны точные сечение и длина. Не рассчитываем стоимость без этих данных.</p></> : <>
              <p className="mt-4"><strong className="font-display text-4xl font-semibold">{formatPrice(product.pricePerM2)} ₽</strong><span className="ml-2 text-sm text-pine-900/50">/ м²</span><span className="ml-3 rounded-full bg-oak-100 px-2.5 py-1.5 text-xs font-bold text-oak-700">−10%</span></p>
              <p className="mt-2 text-xs text-pine-900/55">Ориентир поставщика: <span className="line-through">{formatPrice(product.marketPricePerM2)} ₽/м²</span>{product.priceBasis?.isAnalogue ? " · по аналогу" : ""}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-pine-900/10 pt-4"><div><p className="text-[11px] text-pine-900/50">За кубометр</p><p className="mt-1 text-lg font-semibold">{formatPrice(getUnitPrice(product, "m3"))} ₽</p></div><div><p className="text-[11px] text-pine-900/50">За доску {length / 1000} м</p><p className="mt-1 text-lg font-semibold">{formatPrice(getUnitPrice(product, "piece"))} ₽</p></div></div>
              <p className="mt-4 text-xs leading-relaxed text-pine-900/50">Площадь по указанной ширине, не по рабочему перекрытию. Доставка отдельно. Итоговую цену и комплектность подтверждаем перед заказом.</p>
            </>}
            <a href="#lead" className="btn-primary mt-6 w-full">Запросить расчёт<ArrowRight className="h-4 w-4" /></a><a href={`tel:${site.phoneHref}`} className="btn-outline mt-3 w-full"><Phone className="h-4 w-4" />{site.phone}</a>
            {!product.priceOnRequest ? <Link href={`/calculator?product=${product.slug}`} className="mt-4 block text-center text-xs font-semibold text-pine-800 underline underline-offset-4">Посчитать м³ и целые доски</Link> : null}
          </div>
          {source ? <div className="mt-5 rounded-2xl border border-pine-900/10 bg-white/60 p-5"><p className="text-xs font-semibold">На чём основан расчёт</p><p className="mt-2 text-xs leading-relaxed text-pine-900/60">{source.title} · {source.supplier}. {product.priceBasis?.note}</p><Link href={`/prices#${source.id}`} className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-pine-800">Исходная цена и формула<ExternalLink className="h-3.5 w-3.5" /></Link></div> : null}
        </div>
      </div>
      <div className="mt-8 rounded-3xl border border-pine-900/10 bg-white p-6 sm:p-8"><h2 className="font-display text-2xl font-semibold">О материале</h2><p className="mt-3 max-w-4xl text-sm leading-relaxed text-pine-900/65">{product.description}</p><ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">{product.features.map((f) => <li key={f} className="flex items-start gap-2 text-pine-900/70"><Check className="mt-0.5 h-4 w-4 shrink-0 text-pine-600" />{f}</li>)}</ul></div>
    </div></section>
    <section id="lead" className="scroll-mt-28 bg-pine-950 py-14 text-cream"><div className="container-x grid items-center gap-10 lg:grid-cols-2"><div><p className="eyebrow text-oak-300">Заявка на материал</p><h2 className="mt-3 font-display text-3xl font-semibold">{product.name}</h2><p className="mt-4 max-w-md text-sm leading-relaxed text-cream/60">Укажите количество и единицу измерения. Подтвердим сорт, состав партии и доставку по Владимиру и области.</p></div><LeadForm source={`product-${product.slug}`} productName={product.name} productSlug={product.slug} variant="dark" title="Запросить расчёт" /></div></section>
    {related.length ? <section className="py-14"><div className="container-x"><h2 className="font-display text-3xl font-semibold">Другие размеры</h2><div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div></div></section> : null}
  </>;
}
