import type { Metadata } from "next";
import Link from "next/link";
import {
  Banknote,
  Check,
  Clock,
  CreditCard,
  FileText,
  MapPin,
  PackageCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/delivery" },
  title: "Доставка и оплата пиломатериалов",
  description:
    `Доставка шпунтованной доски, вагонки и блок-хауса по Владимиру, области и России. Самовывоз со склада с ${site.launchFrom}, оплата наличными, картой и по счёту.`,
};

const zones = [
  { zone: "Владимир", price: "от 1 500 ₽", note: "до 3 м³, разгрузка силами водителя" },
  { zone: "До 30 км от Владимира", price: "от 2 500 ₽", note: "по тарифу за км, согласуем заранее" },
  { zone: "Владимирская область", price: "от 3 500 ₽", note: "Ковров, Муром, Гусь-Хрустальный и другие города" },
  { zone: "Регионы РФ", price: "по расчёту", note: "ТК: Деловые линии, ПЭК, СДЭК" },
];

const steps = [
  { title: "Заявка", text: "Присылаете объём, сорт и удобный срок. Отвечаем в рабочее время." },
  { title: "Подбор и расчёт", text: "Фиксируем позиции, длины, стоимость доставки и график отгрузки." },
  { title: "Счёт и оплата", text: "Счёт для юрлица или ссылка для оплаты картой. Резерв партии 3 дня." },
  { title: "Отгрузка", text: `С ${site.launchFrom}: самовывоз со склада или доставка по согласованной дате.` },
];

export default async function DeliveryPage() {
  const products = await getProducts();

  return (
    <>
      <section className="bg-pine-950 py-14 text-cream sm:py-16">
        <div className="container-x">
          <nav className="flex items-center gap-2 text-[11px] text-cream/45">
            <Link href="/" className="transition hover:text-cream">
              Главная
            </Link>
            <span>/</span>
            <span className="text-cream/80">Доставка и оплата</span>
          </nav>
          <p className="eyebrow mt-6 text-oak-300">Логистика</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.06] tracking-tight">
            Доставка и оплата
          </h1>
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-cream/60">
            Доставляем по Владимиру, области и России. Собственная доставка —
            по Владимиру и области, дальше — транспортными компаниями.
            Отгрузки начинаются в {site.launchIn} года.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Truck,
              title: "Доставка по Владимиру и области",
              text: "Свой транспорт, разгрузка силами водителя. Дата и время согласуются при подтверждении заявки.",
            },
            {
              icon: PackageCheck,
              title: "Регионы России",
              text: "Организуем передачу в ТК, упакуем пакеты в стрейч и прокладки. Страховка партии по желанию.",
            },
            {
              icon: Warehouse,
              title: "Самовывоз со склада",
              text: `С ${site.launchFrom}, после открытия площадки. Погрузка на месте, помощь с креплением груза.`,
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-pine-900/10 bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-900 text-oak-300">
                <item.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-pine-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-pine-900/60">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-pine-900/10 bg-sand/60 py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-3xl border border-pine-900/10 bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-pine-900/10 px-6 py-5">
              <h2 className="font-display text-xl font-semibold text-pine-950">
                Тарифы на доставку
              </h2>
              <Truck className="h-5 w-5 text-oak-600" />
            </div>
            <ul className="divide-y divide-pine-900/8">
              {zones.map((zone) => (
                <li key={zone.zone} className="flex flex-wrap items-baseline justify-between gap-2 px-6 py-4">
                  <div>
                    <p className="font-medium text-pine-950">{zone.zone}</p>
                    <p className="mt-0.5 text-xs text-pine-900/45">{zone.note}</p>
                  </div>
                  <span className="rounded-full bg-cream px-3 py-1.5 text-sm font-semibold text-pine-900">
                    {zone.price}
                  </span>
                </li>
              ))}
            </ul>
            <p className="border-t border-pine-900/10 bg-cream/70 px-6 py-4 text-[11px] leading-relaxed text-pine-900/50">
              Тарифы ориентировочные и зависят от объёма, длины досок и
              возможности подъезда. Точную стоимость сообщим при согласовании
              заявки.
            </p>
          </div>

          <div className="rounded-3xl border border-pine-900/10 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-pine-950">Оплата</h2>
            <ul className="mt-4 space-y-4 text-sm text-pine-900/65">
              {[
                { icon: Banknote, title: "Наличные", text: "При самовывозе и получении на складе." },
                { icon: CreditCard, title: "Карта / перевод", text: "Ссылка на оплату для физлиц. Без комиссии." },
                { icon: FileText, title: "По счёту", text: "Для ИП и ООО: счёт, договор, УПД. НДС и без НДС." },
                { icon: Clock, title: "Резерв", text: "Держим партию 3 рабочих дня после подтверждения." },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pine-50 text-pine-700">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-pine-950">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-pine-900/55">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl bg-oak-100/70 p-4 text-xs leading-relaxed text-pine-900/65">
              <strong className="font-semibold text-pine-950">Склад в аренде:</strong>{" "}
              самовывоз доступен с {site.launchFrom}. До открытия — доставка или
              отгрузка со склада производства по графику.
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow="Как оформить"
            title="Четыре шага от заявки до разгрузки"
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-3xl border border-pine-900/10 bg-white p-6">
                <span className="font-display text-3xl font-semibold text-oak-500">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-pine-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-900/60">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-pine-900/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-oak-600" />
              <div>
                <p className="font-semibold text-pine-950">Адрес склада появится после открытия</p>
                <p className="mt-1 text-sm text-pine-900/55">
                  {site.city}. Подбираем площадку — оставьте заявку, сообщим адрес
                  и график первыми.
                </p>
              </div>
            </div>
            <Link href="/contacts" className="btn-dark whitespace-nowrap">
              Контакты
              <Check className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-pine-900/10 bg-sand/60 py-14 sm:py-18">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-oak-600">Расчёт доставки</p>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-tight text-pine-950">
              Посчитаем доставку вместе с партией
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-pine-900/60">
              Укажите город, объём и нужную дату — подберём транспорт и назовём
              итоговую стоимость. Для регионов рассчитаем передачу в ТК.
            </p>
          </div>
          <LeadForm
            source="delivery-page"
            products={products.map((product) => ({ slug: product.slug, name: product.name }))}
            title="Рассчитать доставку"
            description="Ответим в рабочее время и предложим удобный вариант отгрузки."
            submitLabel="Рассчитать доставку"
          />
        </div>
      </section>
    </>
  );
}
