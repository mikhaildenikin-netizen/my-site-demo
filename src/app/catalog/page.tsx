import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, LayoutGrid, List, Search } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PriceTable } from "@/components/price-table";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/lib/catalog";
import { priceDate } from "@/lib/pricing";
import { getProducts } from "@/lib/products";
import { specificationNote } from "@/lib/specification";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  alternates: { canonical: "/catalog" },
  title: "Каталог пиломатериалов во Владимире — временный прайс −10%",
  description: "Доска пола, имитация бруса, штиль, калиброванная доска, евровагонка, блок-хаус. Размеры по спецификации, количество досок в кубе, цены за м² и м³.",
};
type Params = { category?: string; view?: string; q?: string; source?: string };
export default async function CatalogPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const category = categories.find((item) => item.slug === params.category);
  const all = await getProducts();
  const q = (params.q ?? "").trim().slice(0, 120);
  const specOnly = params.source === "spec";
  const products = all.filter((p) => (!category || p.category === category.slug) && (!specOnly || p.fromSpecification) && (!q || `${p.name} ${p.grade} ${p.profile} ${p.thicknessMm} ${p.widthMm}`.toLocaleLowerCase("ru").includes(q.toLocaleLowerCase("ru"))));
  const isPrice = params.view === "price";
  function href(change: Partial<Params>) {
    const values = { category: category?.slug, view: isPrice ? "price" : undefined, q, source: specOnly ? "spec" : undefined, ...change };
    const search = new URLSearchParams();
    for (const [key, val] of Object.entries(values)) if (val) search.set(key, val);
    return `/catalog${search.size ? `?${search}` : ""}`;
  }
  return <>
    <section className="relative overflow-hidden bg-pine-950 py-12 text-cream sm:py-16"><div className="container-x">
      <nav className="text-xs text-cream/50"><Link href="/" className="hover:text-cream">Главная</Link> / Каталог{category ? ` / ${category.shortName}` : ""}</nav>
      <div className="mt-7 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
        <div><p className="eyebrow text-oak-300">Расширенный ассортимент · ель и сосна</p><h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">{category?.name ?? "Каталог пиломатериалов"}</h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/65">{category?.description ?? "Добавили размеры из спецификации поставщика. Доска пола, имитация бруса, штиль, калиброванная доска и евровагонка — с количеством досок в кубе."}</p></div>
        <div className="rounded-2xl border border-cream/15 bg-white/5 p-5"><p className="font-display text-3xl text-oak-200">−10%</p><p className="mt-2 text-xs text-cream/65">От открытых прайсов Владимира</p><p className="mt-1 text-xs text-cream/40">Временный расчёт · {priceDate()}</p><Link href="/prices" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-cream">Как считаем цены <ArrowRight className="h-3.5 w-3.5" /></Link></div>
      </div>
    </div></section>
    <section className="py-8 sm:py-10"><div className="container-x">
      <div className="flex flex-wrap gap-2"><Link href={href({ category: undefined })} className={`rounded-full border px-4 py-2 text-xs font-semibold ${!category ? "border-pine-900 bg-pine-900 text-cream" : "border-pine-900/15 hover:bg-white"}`}>Вся продукция</Link>{categories.map((item) => <Link key={item.slug} href={href({ category: item.slug })} className={`rounded-full border px-4 py-2 text-xs font-semibold ${item.slug === category?.slug ? "border-pine-900 bg-pine-900 text-cream" : "border-pine-900/15 hover:bg-white"}`}>{item.shortName}</Link>)}</div>
      <div className="my-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <form action="/catalog" className="relative max-w-sm flex-1"><Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-pine-900/45" />
          <input type="search" name="q" defaultValue={q} aria-label="Поиск продукции" placeholder="Название или размер" className="field !pl-10 !pr-16" />
          {category ? <input type="hidden" name="category" value={category.slug} /> : null}{isPrice ? <input type="hidden" name="view" value="price" /> : null}{specOnly ? <input type="hidden" name="source" value="spec" /> : null}
          <button type="submit" className="absolute right-3 top-3 text-xs font-semibold text-pine-800">Найти</button>
        </form>
        <div className="flex flex-wrap items-center gap-3"><Link href={href({ source: specOnly ? undefined : "spec" })} aria-pressed={specOnly} className={`rounded-full border px-3.5 py-2 text-xs ${specOnly ? "border-oak-500 bg-oak-100 text-oak-700" : "border-pine-900/15 text-pine-900/65"}`}>Только из спецификации</Link>
          <div className="flex gap-1 rounded-full border border-pine-900/15 bg-white p-1"><Link href={href({ view: undefined })} className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs ${!isPrice ? "bg-pine-900 text-cream" : "text-pine-900/60"}`}><LayoutGrid className="h-3.5 w-3.5" />Карточки</Link><Link href={href({ view: "price" })} className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs ${isPrice ? "bg-pine-900 text-cream" : "text-pine-900/60"}`}><List className="h-3.5 w-3.5" />Прайс</Link></div>
        </div>
      </div>
      <p className="mb-5 text-xs text-pine-900/50">Позиций: {products.length} · всего в каталоге: {all.length}{q ? ` · поиск: «${q}»` : ""}</p>
      {!products.length ? <div className="rounded-3xl border border-pine-900/10 bg-white py-14 text-center"><h2 className="font-display text-2xl">Ничего не найдено</h2><Link href="/catalog" className="btn-outline mt-5">Сбросить фильтры</Link></div> : isPrice ? <PriceTable products={products} /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>}
      <aside className="mt-8 rounded-2xl border border-oak-300/50 bg-oak-100/50 p-5"><h2 className="text-sm font-semibold">Важно о партии и сортности</h2><p className="mt-2 text-xs leading-relaxed text-pine-900/70">{specificationNote}</p></aside>
      <div className="mt-5 flex flex-wrap items-center gap-5 text-sm"><a href="/api/pricelist" className="inline-flex items-center gap-2 font-semibold text-pine-800"><Download className="h-4 w-4" />Скачать прайс для Excel</a><Link href="/prices" className="text-pine-900/65 underline underline-offset-4">Источники и дата сравнения</Link></div>
    </div></section>
    <section className="border-t border-pine-900/10 bg-sand/60 py-14"><div className="container-x grid items-center gap-10 lg:grid-cols-2"><div><p className="eyebrow text-oak-600">Подбор партии</p><h2 className="mt-3 font-display text-3xl font-semibold">Посчитаем доски, объём<br />и доставку</h2><p className="mt-4 max-w-md text-sm leading-relaxed text-pine-900/65">Укажите размер, нужное количество и единицу: м², м³ или штуки. Подтвердим состав партии и итоговую стоимость.</p></div><LeadForm source="catalog-page" products={all.map(({slug,name})=>({slug,name}))} title="Запросить расчёт" /></div></section>
  </>;
}
