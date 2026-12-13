import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  ClipboardList,
  Factory,
  FileText,
  MapPin,
  Phone,
  Ruler,
  Sparkles,
  Thermometer,
  Truck,
} from "lucide-react";
import { Calculator } from "@/components/calculator";
import { LeadForm } from "@/components/lead-form";
import { ProductCard } from "@/components/product-card";
import { PriceTable } from "@/components/price-table";
import { SectionHeading } from "@/components/section-heading";
import { categories, discountPercent, formatPrice } from "@/lib/catalog";
import { getProducts, maxSavingPercent, minPrice } from "@/lib/products";
import { advantages, faq, roadmap, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Доска пола, вагонка и имитация бруса во Владимире — прайс со скидкой 10%",
  description:
    "Пиломатериалы во Владимире: доска пола, имитация бруса, штиль, калиброванная доска, евровагонка и блок-хаус. Размеры по спецификации, досок в кубе, временный прайс −10% от открытых цен поставщиков.",
  keywords: [
    "пиломатериалы Владимир",
    "доска пола Владимир",
    "имитация бруса Владимир",
    "евровагонка Владимир",
    "калиброванная доска",
  ],
  alternates: { canonical: "/" },
};

export const dynamic = "force-dynamic";

const advantageIcons = [Factory, Thermometer, BadgeCheck, Truck];

export default async function HomePage() {
  const products = await getProducts();
  const fromPrice = minPrice(products);
  const saving = maxSavingPercent(products);
  const productOptions = products.map((product) => ({
    slug: product.slug,
    name: product.name,
  }));
  const calcItems = products.filter((p) => !p.priceOnRequest).map((product) => ({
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
  const popular = products.filter((product) => product.popular).slice(0, 6);
  const showcase = popular.length > 0 ? popular : products.slice(0, 6);
  const example = products.find((p) => p.fromSpecification && !p.priceOnRequest) ?? products[0];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-pine-950 text-cream">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-pine-700/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-oak-600/20 blur-3xl" />
        <div className="container-x relative grid gap-12 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-oak-300/30 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-oak-200">
              <CalendarClock className="h-3.5 w-3.5" />
              Старт продаж — {site.launch}
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,5.2vw,3.9rem)] font-semibold leading-[1.03] tracking-tight">
              Доска пола, вагонка и имитация бруса{" "}
              <span className="relative inline-block text-oak-300">
                по прозрачному прайсу
                <svg
                  className="absolute -bottom-2 left-0 h-2.5 w-full text-oak-500/70"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 7c40-5 95-6 196-2" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/65 sm:text-base">
              Доска пола, имитация бруса, штиль, евровагонка и калиброванная доска — по спецификации поставщика. Временный прайс: открытые цены Владимира минус 10%. Итоговую стоимость подтверждаем при заказе.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalog" className="btn-primary">
                Смотреть каталог и цены
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#lead" className="btn-light-outline">
                Получить прайс-лист
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/12 pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-cream/45">
                  Цена от
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-cream sm:text-2xl">
                  {formatPrice(fromPrice)} ₽<span className="text-xs font-normal text-cream/50"> /м²</span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-cream/45">
                  От ориентира
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-oak-300 sm:text-2xl">
                  −{saving}%
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-cream/45">
                  Мин. партия
                </dt>
                <dd className="mt-1.5 font-display text-xl font-semibold text-cream sm:text-2xl">
                  от 1 м²
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] border border-cream/12 shadow-soft">
              <Image
                src="/images/hero.jpg"
                alt="Шпунтованная доска и блок-хаус на складе пиломатериалов"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-cream/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-pine-900">
                Ель / сосна · новые размеры
              </div>
            </div>

            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-cream/15 bg-pine-900/95 p-4 backdrop-blur sm:left-6 sm:right-auto sm:bottom-6 sm:w-64">
              <p className="text-[10px] uppercase tracking-[0.16em] text-cream/45">
                100 м² · {example.profile} {formatPrice(example.thicknessMm)} мм
              </p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-cream/50 line-through">{formatPrice(example.marketPricePerM2 * 100)} ₽ ориентир</p>
                  <p className="font-display text-2xl font-semibold text-oak-200">{formatPrice(example.pricePerM2 * 100)} ₽</p>
                </div>
                <span className="rounded-full bg-oak-400 px-2.5 py-1 text-[11px] font-bold text-pine-950">
                  −10%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 bg-pine-900/60">
          <div className="container-x flex flex-wrap items-center gap-x-8 gap-y-3 py-4 text-[11px] font-medium uppercase tracking-[0.14em] text-cream/55 sm:text-xs">
            {[
              "Прямые поставки с производства",
              "Сорт А–В / категория С",
              "Упаковка — термоплёнка",
              "Доставка по Владимиру и РФ",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-oak-300" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Продукция"
            title="Ассортимент для пола, стен и фасада"
            description="Пол, стены и фасад из одной партии: подберём сорт и длину под задачу, посчитаем объём и соберём отгрузку."
            action={
              <Link href="/catalog" className="btn-outline">
                Весь каталог
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {categories.slice(0, 6).map((category) => {
              const count = products.filter((product) => product.category === category.slug).length;
              const categoryFrom = minPrice(
                products.filter((product) => product.category === category.slug),
              );

              return (
                <Link
                  key={category.slug}
                  href={`/catalog?category=${category.slug}`}
                  className="group relative overflow-hidden rounded-3xl border border-pine-900/10 bg-pine-950"
                >
                  <div className="relative aspect-[4/3] min-h-[300px]">
                    <Image
                      src={category.imageUrl}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine-950 via-pine-950/45 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-oak-300">
                      {category.tagline}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-cream">
                      {category.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-cream/60">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-cream/15 pt-3.5 text-xs">
                      <span className="text-cream/55">{count} позиции</span>
                      <span className="flex items-center gap-1.5 font-semibold text-cream">
                        от {formatPrice(categoryFrom)} ₽/м²
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="border-y border-pine-900/10 bg-sand/60 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Почему дешевле"
            title="Понятная цена и честная спецификация"
            description="Показываем размеры, сортность и условия поставщика. Цены, единицы измерения и источники сравнения не скрываем."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => {
              const Icon = advantageIcons[index] ?? Sparkles;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-pine-900/10 bg-cream/80 p-6 transition hover:-translate-y-1 hover:border-oak-400/50 hover:bg-white hover:shadow-card"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-900 text-oak-300 transition group-hover:bg-oak-500 group-hover:text-pine-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-pine-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine-900/60">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="По спецификации"
            title="Размеры из новой поставки"
            description="Сорт А–В, ель и сосна. Уточняем состав партии, объём и сроки отгрузки."
            action={
              <Link href="/catalog" className="btn-outline">
                Все позиции
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* PRICE TABLE */}
      <section id="prices" className="scroll-mt-28 pb-16 sm:pb-20">
        <div className="container-x">
          <SectionHeading eyebrow="Прайс по спецификации" title="Размеры, досок в кубе и цены" description="20 размерных позиций и категория С. Меняйте единицу цены: квадратный метр, кубометр или доска." action={<Link href="/prices" className="btn-outline">Как считаем цены<ArrowRight className="h-4 w-4" /></Link>} />
          <div className="mt-8"><PriceTable products={products.filter((p) => p.fromSpecification)} /></div>
          <Link href="/catalog?view=price" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-pine-800">Весь ассортимент, включая прежние размеры<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" className="scroll-mt-28 border-y border-pine-900/10 bg-sand/60 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Расчёт"
            title="Сколько досок нужно на вашу партию"
            description="Укажите м³, м² или штуки — посчитаем целые доски, их объём и предварительную стоимость."
          />
          <div className="mt-9">
            <Calculator items={calcItems} />
          </div>
        </div>
      </section>

      {/* ROADMAP / LAUNCH */}
      <section id="roadmap" className="scroll-mt-28 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Планы запуска"
              title="Сейчас — приём заявок. В марте — первые отгрузки"
              description="Мы запускаем продажи поэтапно, чтобы каждая партия уходила сухой и ровной. Ниже — что происходит сейчас."
            />

            <ol className="mt-8 space-y-3">
              {roadmap.map((step, index) => (
                <li
                  key={step.period}
                  className="relative flex gap-4 rounded-2xl border border-pine-900/10 bg-white p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine-900 font-display text-sm font-semibold text-oak-200">
                    0{index + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-oak-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-oak-700">
                        {step.period}
                      </span>
                      <h3 className="font-semibold text-pine-950">{step.title}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-pine-900/60">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-pine-900/10 bg-pine-950 text-cream">
            <div className="relative aspect-[16/9]">
              <Image
                src="/images/warehouse.jpg"
                alt="Склад пиломатериалов"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950 to-transparent" />
              <div className="absolute inset-x-0 top-0 p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-oak-400 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-pine-950">
                  <MapPin className="h-3 w-3" /> В процессе
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">
                Арендуем офис и склад
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                Сейчас ведём переговоры по площадке во Владимире и области. До
                открытия работаем на предзаказ: партии собираются с
                производства и отгружаются по согласованному графику.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-cream/70">
                {[
                  "Тёплый склад, от 300 м², с подъездом для фур",
                  "Зона выдачи и место под образцы профилей",
                  "Офис продаж с шоурумом",
                  "Адрес опубликуем сразу после подписания",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-cream/12 bg-white/[0.04] p-4 text-xs leading-relaxed text-cream/55">
                Есть подходящее помещение или вопрос по самовывозу? Напишите —
                менеджер обсудит детали и варианты поставки.
              </div>
              <a href="#lead" className="btn-primary mt-5 w-full">
                Связаться с нами
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="border-y border-pine-900/10 bg-sand/60 py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pine-900/10">
            <Image
              src="/images/vagonka.jpg"
              alt="Вагонка штиль, сорт А"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-cream/95 px-4 py-3 backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.16em] text-pine-900/45">
                Иллюстрация профиля
              </p>
              <p className="mt-1 text-sm font-semibold text-pine-950">
                Фото конкретной партии — по запросу
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Контроль качества"
              title="Что согласуем перед отгрузкой"
              description="Размер, влажность и состав партии влияют на монтаж и результат. Уточним характеристики материала до оформления заказа."
            />
            <ul className="mt-7 space-y-4">
              {[
                {
                  icon: Thermometer,
                  title: "Влажность партии",
                  text: "Согласуем условия сушки и фактическую влажность. В новой спецификации процент влажности не указан.",
                },
                {
                  icon: Ruler,
                  title: "Геометрия и замок",
                  text: "Уточним рабочую ширину, профиль и допуски для выбранного размера.",
                },
                {
                  icon: BadgeCheck,
                  title: "Сортировка по сорту",
                  text: "Сорт А–В и долю категории С согласуем по условиям спецификации поставщика.",
                },
                {
                  icon: ClipboardList,
                  title: "Документы и упаковка",
                  text: "Материал из спецификации упакован в термоплёнку. Согласуем документы и условия отгрузки.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-pine-900/10 bg-cream text-pine-800">
                    <item.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-pine-950">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-pine-900/60">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LEAD */}
      <section id="lead" className="scroll-mt-24 bg-pine-950 py-16 text-cream sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="eyebrow text-oak-300">Заявка</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-semibold leading-[1.08] tracking-tight">
              Запросите расчёт своей партии
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/60">
              Оставьте контакты, размеры и количество — уточним сортность, состав партии и стоимость. Текущий прайс предварительный.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-4 rounded-2xl border border-cream/12 bg-white/[0.04] p-4 transition hover:border-oak-300/50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-oak-400 text-pine-950">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-cream/45">
                    Позвонить
                  </span>
                  <span className="text-lg font-semibold text-cream">{site.phone}</span>
                </span>
              </a>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-cream/12 bg-white/[0.04] p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-cream/45">График</p>
                  <p className="mt-1.5 font-medium text-cream/80">{site.hours}</p>
                </div>
                <div className="rounded-2xl border border-cream/12 bg-white/[0.04] p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-cream/45">Регион</p>
                  <p className="mt-1.5 font-medium text-cream/80">{site.city}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-oak-300/25 bg-oak-400/10 p-4 text-sm leading-relaxed text-oak-100">
              <strong className="font-semibold">Приём заявок открыт.</strong>{" "}
              Отгрузки и самовывоз — с {site.launchFrom}, после открытия
              склада. Адрес сообщим всем, кто оставил заявку.
            </div>
          </div>

          <LeadForm
            source="home-hero-form"
            products={productOptions}
            variant="dark"
            title="Прайс-лист и расчёт"
            description="Заполните форму — менеджер перезвонит и подтвердит цену и объём партии."
            submitLabel="Получить прайс и расчёт"
          />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Вопросы"
            title="Коротко о главном"
            description="Если не нашли ответ — позвоните, объясним по делу без скриптов."
          />
          <div className="divide-y divide-pine-900/10 border-y border-pine-900/10">
            {faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-pine-950 marker:hidden">
                  {item.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-pine-900/15 text-pine-700 transition group-open:rotate-45 group-open:border-oak-400 group-open:bg-oak-400 group-open:text-pine-950">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-pine-900/60">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-pine-900 px-6 py-10 text-cream sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-oak-500/20 blur-3xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="eyebrow text-oak-300">Каталог</p>
                <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                  Выберите сорт и длину — остальное посчитаем
                </h2>
                <p className="mt-2 max-w-xl text-sm text-cream/60">
                  В каталоге есть размеры, профили, характеристики и цены по
                  каждой позиции. Поможем подобрать под пол, стены или фасад.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/catalog" className="btn-primary whitespace-nowrap">
                  Перейти в каталог
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/calculator" className="btn-light-outline whitespace-nowrap">
                  Калькулятор
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
