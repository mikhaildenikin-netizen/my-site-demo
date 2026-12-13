import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator as CalculatorIcon, CheckCircle2, Info } from "lucide-react";
import { Calculator } from "@/components/calculator";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/calculator" },
  title: "Калькулятор пиломатериалов — доски, вагонка, блок-хаус",
  description:
    "Рассчитайте количество целых досок и объём партии в м³ по точным размерам. Доска пола, имитация бруса, штиль, евровагонка и калиброванная доска.",
};

export default async function CalculatorPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product: initialSlug } = await searchParams;
  const products = await getProducts();
  const items = products.filter((p) => !p.priceOnRequest).map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    thicknessMm: product.thicknessMm,
    widthMm: product.widthMm,
    pricePerM2: product.pricePerM2,
    marketPricePerM2: product.marketPricePerM2,
    lengthOptions: product.lengthOptions,
    priceBasis: product.priceBasis,
    piecesPerM3: product.piecesPerM3,
    priceOnRequest: product.priceOnRequest,
  }));

  return (
    <>
      <section className="relative overflow-hidden bg-pine-950 py-14 text-cream sm:py-16">
        <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-pine-700/40 blur-3xl" />
        <div className="container-x relative">
          <nav className="flex items-center gap-2 text-[11px] text-cream/45">
            <Link href="/" className="transition hover:text-cream">
              Главная
            </Link>
            <span>/</span>
            <span className="text-cream/80">Калькулятор</span>
          </nav>
          <p className="eyebrow mt-6 flex items-center gap-2 text-oak-300">
            <CalculatorIcon className="h-4 w-4" /> Расчёт объёма
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.06] tracking-tight">
            Калькулятор пиломатериалов
          </h1>
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-cream/60">
            Посчитайте, сколько досок нужно на площадь: пол, стены или фасад.
            Выберите количество в м², м³ или штуках. Расчёт по габаритам, с округлением до целых досок. Рабочую ширину профиля уточняем при заказе.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Calculator items={items} initialSlug={initialSlug} />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              {
                title: "Рабочая ширина",
                text: "Рабочая ширина не указана в спецификации. Площадь считается по габаритам и не равна подтверждённой площади перекрытия.",
              },
              {
                title: "Запас на подрезку",
                text: "5–10 % для простых помещений, 15–20 % для диагональной укладки, комнат со сложной геометрией и фасадов.",
              },
              {
                title: "Точный объём",
                text: "Объём равен толщине × ширине × длине × числу досок. Никакой скрытой надбавки на строжку; запас задаётся отдельно.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-3xl border border-pine-900/10 bg-white p-6">
                <CheckCircle2 className="h-5 w-5 text-pine-500" />
                <h3 className="mt-3 font-display text-lg font-semibold text-pine-950">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-900/60">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-oak-300/50 bg-oak-100/50 p-5 text-sm leading-relaxed text-pine-900/70">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-oak-600" />
            <p>
              Точный расклад и остатки подтверждает менеджер при согласовании
              партии. Отгрузки — с {site.launchFrom}.{" "}
              <Link href="/catalog" className="font-semibold text-pine-900 underline underline-offset-4">
                Перейти в каталог
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-pine-900/10 bg-sand/60 py-14 sm:py-18">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Проверка расчёта"
            title="Менеджер пересчитает и зафиксирует цену"
            description="Пришлите площадь и задачу — сверим расчёт, предложим сорт и длину, а также вариант доставки. Ответим в рабочее время."
            action={
              <Link href="/catalog" className="btn-outline mt-2">
                Открыть каталог
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <LeadForm
            source="calculator-page"
            products={products.map((product) => ({ slug: product.slug, name: product.name }))}
            title="Проверить расчёт"
            description="Приложим прайс и расчёт под ваш объём в ответном письме или в мессенджере."
            submitLabel="Отправить на проверку"
          />
        </div>
      </section>
    </>
  );
}
