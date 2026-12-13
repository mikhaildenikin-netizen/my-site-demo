import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Check,
  MapPin,
  Phone,
  Thermometer,
  Warehouse,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { roadmap, site } from "@/lib/site";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "О компании — пиломатериалы напрямую с производства",
  description: `Лесной двор — продажа шпунтованной доски, вагонки и блок-хауса с камерной сушкой. Прямые поставки, цены ниже рынка, запуск склада в ${site.launchIn}.`,
};

export default async function AboutPage() {
  const products = await getProducts();

  return (
    <>
      <section className="relative overflow-hidden bg-pine-950 py-14 text-cream sm:py-18">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-oak-500/20 blur-3xl" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <nav className="flex items-center gap-2 text-[11px] text-cream/45">
              <Link href="/" className="transition hover:text-cream">
                Главная
              </Link>
              <span>/</span>
              <span className="text-cream/80">О компании</span>
            </nav>
            <p className="eyebrow mt-6 text-oak-300">О компании</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4.6vw,3.3rem)] font-semibold leading-[1.05] tracking-tight">
              Пиломатериалы без наценки за бренд и посредников
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-cream/60">
              Мы запускаем «Лесной двор» — небольшой склад пиломатериалов во Владимире
              и области. Работаем напрямую с производством, поэтому держим цену
              ниже рынка и отвечаем за каждую партию: сушку, геометрию и сорт.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalog" className="btn-primary">
                Каталог продукции
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${site.phoneHref}`} className="btn-light-outline">
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-cream/12">
            <Image
              src="/images/warehouse.jpg"
              alt="Склад пиломатериалов"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-cream/15 bg-pine-950/80 p-4 backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.16em] text-cream/45">
                Статус площадки
              </p>
              <p className="mt-1.5 text-sm font-semibold text-cream">
                Переговоры по аренде офиса и склада
              </p>
              <p className="mt-1 text-xs text-cream/55">
                Запуск отгрузок — {site.launch}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="container-x grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Зачем мы это делаем"
              title="Рынок пиломатериалов непрозрачный. Мы делаем его понятным"
              description="Доска продаётся «по сорту», но на деле сорт оказывается разным в одной пачке, а влажность — 25 % вместо заявленных 12. Мы строим работу так, чтобы клиент получил именно то, что видел в прайсе."
            />
            <div className="mt-7 space-y-4">
              {[
                {
                  icon: Building2,
                  title: "Прямые контракты с производством",
                  text: "Для временного прайса используем открытые цены местных поставщиков минус 10%. Источники и аналоги указаны на сайте.",
                },
                {
                  icon: Thermometer,
                  title: "Ответственность за сушку",
                  text: "В новой спецификации влажность не указана. Условия сушки и фактическую влажность уточняем для выбранной партии.",
                },
                {
                  icon: BadgeCheck,
                  title: "Честная сортировка",
                  text: "В спецификации указан А–В и допуск категории С. Долю категории С и состав партии согласуем до заказа.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-pine-900/10 bg-white p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pine-900 text-oak-300">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-pine-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-pine-900/60">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-3xl border border-pine-900/10 bg-white p-6 sm:p-8">
              <p className="eyebrow text-oak-600">Что сейчас</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-pine-950">
                Открытый запуск: этапы
              </h2>
              <ol id="roadmap" className="mt-6 scroll-mt-28 space-y-5">
                {roadmap.map((step, index) => (
                  <li key={step.period} className="relative flex gap-4 pb-5 last:pb-0">
                    <div className="flex flex-col items-center">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-oak-100 text-xs font-bold text-oak-700">
                        0{index + 1}
                      </span>
                      {index < roadmap.length - 1 ? (
                        <span className="mt-1 w-px flex-1 bg-pine-900/15" />
                      ) : null}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-oak-600">
                        {step.period}
                      </span>
                      <h3 className="mt-1 font-semibold text-pine-950">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-pine-900/60">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 rounded-3xl border border-pine-900/10 bg-sand/70 p-6">
              <div className="flex items-center gap-3">
                <Warehouse className="h-5 w-5 text-oak-600" />
                <h3 className="font-display text-lg font-semibold text-pine-950">
                  Требования к площадке
                </h3>
              </div>
              <ul className="mt-4 grid gap-2.5 text-sm text-pine-900/65 sm:grid-cols-2">
                {[
                  "Тёплый склад от 300 м²",
                  "Подъезд для фур и манипулятора",
                  "Офис продаж 20–40 м²",
                  "Электричество 380 В",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-pine-900/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                Рассматриваем Владимир и ближайшие районы области. Адрес
                опубликуем сразу после подписания договора аренды.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-pine-900/10 bg-sand/60 py-14 sm:py-18">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: `${products.length}`, label: "позиций в каталоге", icon: CalendarClock },
              { value: "А–В / С", label: "сортность по спецификации", icon: Thermometer },
              { value: "−10%", label: "от открытого прайса Владимира", icon: BadgeCheck },
              { value: "1 м²", label: "минимальная партия", icon: Check },
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-pine-900/10 bg-cream/80 p-6">
                <stat.icon className="h-5 w-5 text-oak-600" />
                <p className="mt-4 font-display text-3xl font-semibold text-pine-950">{stat.value}</p>
                <p className="mt-1.5 text-sm text-pine-900/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow text-oak-600">Сотрудничество</p>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-tight text-pine-950">
              Работаем с частными застройщиками и подрядчиками
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-pine-900/60">
              Для бригад и строительных компаний — отдельные условия: график
              отгрузок под объект, резерв партии, документы для бухгалтерии и
              отсрочка по договорённости.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-pine-900/65">
              {[
                "Безналичный расчёт, счёт и УПД",
                "Резерв партии под этапы стройки",
                "Скидка от 300 м² в одной заявке",
                "Фото и видео партии до оплаты",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <LeadForm
            source="about-page"
            products={products.map((product) => ({ slug: product.slug, name: product.name }))}
            title="Обсудить партию"
            description="Расскажите про объект и объём — предложим сорт и посчитаем поставку."
            submitLabel="Отправить запрос"
          />
        </div>
      </section>
    </>
  );
}
