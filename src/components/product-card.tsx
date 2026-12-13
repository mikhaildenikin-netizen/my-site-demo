import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ruler } from "lucide-react";
import type { Product } from "@/db/schema";
import { formatDimensions, formatPrice } from "@/lib/catalog";
import { getUnitPrice } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  return <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-pine-900/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
    <Link href={`/catalog/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-sand">
      <Image src={product.imageUrl} alt={product.profile} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
        <span className="rounded-full bg-pine-950/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-cream backdrop-blur">{product.fromSpecification ? "По спецификации" : "Другие размеры"}</span>
        {!product.priceOnRequest ? <span className="rounded-full bg-oak-400 px-2.5 py-1.5 text-[11px] font-bold text-pine-950">−10%</span> : null}
      </div>
    </Link>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-pine-900/50"><Ruler className="h-3.5 w-3.5" />{formatDimensions(product.thicknessMm, product.widthMm)} · сорт {product.grade}</p>
      <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-pine-950"><Link href={`/catalog/${product.slug}`} className="hover:text-pine-700">{product.name}</Link></h3>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {product.lengthOptions.length ? <span className="rounded-lg bg-cream px-2.5 py-1.5 text-pine-900/70">{product.lengthOptions.map((n) => formatPrice(n / 1000)).join(" / ")} м</span> : null}
        {product.piecesPerM3 ? <span className="rounded-lg bg-pine-50 px-2.5 py-1.5 font-medium text-pine-800">{formatPrice(product.piecesPerM3)} шт./м³</span> : null}
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 pt-6">
        <div><p className="flex items-baseline gap-1.5"><span className="font-display text-2xl font-semibold text-pine-950">{product.priceOnRequest ? "По запросу" : `${formatPrice(product.pricePerM2)} ₽`}</span>{!product.priceOnRequest ? <span className="text-xs text-pine-900/50">/ м²</span> : null}</p>
          <p className="mt-1 text-xs text-pine-900/50">{product.priceOnRequest ? "Размер и цена уточняются" : `${formatPrice(getUnitPrice(product, "m3"))} ₽ / м³ · предварительно`}</p>
        </div>
        <Link href={`/catalog/${product.slug}`} aria-label={`Подробнее: ${product.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine-900 text-cream transition group-hover:bg-oak-500 group-hover:text-pine-950"><ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </div>
  </article>;
}
