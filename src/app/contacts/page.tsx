import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Warehouse,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/contacts" },
  title: "Контакты — заявки и консультации",
  description:
    `Свяжитесь с Лесным двором: телефон, почта, мессенджеры. Приём заявок на шпунтованную доску, вагонку и блок-хаус. Склад и офис открываются в ${site.launchIn}.`,
};

export default async function ContactsPage() {
  const products = await getProducts();

  const channels = [
    {
      icon: Phone,
      label: "Телефон и WhatsApp",
      value: site.phone,
      href: `tel:${site.phoneHref}`,
      note: site.hours,
    },
    {
      icon: Mail,
      label: "Почта для заявок и счетов",
      value: site.email,
      href: `mailto:${site.email}`,
      note: "Ответим в течение рабочего дня",
    },
    {
      icon: Send,
      label: "Telegram",
      value: "@lesnoy_dvor",
      href: site.telegram,
      note: "Пришлём прайс и фото партий",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Написать в мессенджер",
      href: site.whatsapp,
      note: "Удобно для быстрых вопросов",
    },
  ];

  return (
    <>
      <section className="bg-pine-950 py-14 text-cream sm:py-16">
        <div className="container-x">
          <nav className="flex items-center gap-2 text-[11px] text-cream/45">
            <Link href="/" className="transition hover:text-cream">
              Главная
            </Link>
            <span>/</span>
            <span className="text-cream/80">Контакты</span>
          </nav>
          <p className="eyebrow mt-6 text-oak-300">Связаться</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.06] tracking-tight">
            Принимаем заявки на мартовскую поставку
          </h1>
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-cream/60">
            Позвоните, напишите в мессенджер или оставьте заявку — менеджер
            уточнит объём, сорт и длину, посчитает стоимость и зафиксирует цену.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="group rounded-3xl border border-pine-900/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-oak-400/60 hover:shadow-card"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-pine-900 text-oak-300 transition group-hover:bg-oak-500 group-hover:text-pine-950">
                    <channel.icon className="h-4.5 w-4.5" />
                  </span>
                  <p className="mt-3.5 text-[11px] uppercase tracking-[0.12em] text-pine-900/45">
                    {channel.label}
                  </p>
                  <p className="mt-1 font-semibold text-pine-950">{channel.value}</p>
                  <p className="mt-1 text-xs text-pine-900/50">{channel.note}</p>
                </a>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-pine-900/10 bg-white p-5">
                <div className="flex items-center gap-2 text-pine-900/50">
                  <Clock className="h-4 w-4 text-oak-600" />
                  <p className="text-[11px] uppercase tracking-[0.12em]">График</p>
                </div>
                <p className="mt-3 font-semibold text-pine-950">{site.hours}</p>
                <p className="mt-1 text-xs text-pine-900/50">
                  Воскресенье — выходной. Заявки с сайта принимаем круглосуточно.
                </p>
              </div>
              <div className="rounded-3xl border border-pine-900/10 bg-white p-5">
                <div className="flex items-center gap-2 text-pine-900/50">
                  <Building2 className="h-4 w-4 text-oak-600" />
                  <p className="text-[11px] uppercase tracking-[0.12em]">Реквизиты</p>
                </div>
                <p className="mt-3 text-sm font-semibold text-pine-950">{site.legalName}</p>
                <p className="mt-1 text-xs leading-relaxed text-pine-900/50">
                  {site.inn}
                  <br />
                  Работаем с физлицами, ИП и ООО
                </p>
              </div>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-3xl border border-pine-900/10 bg-pine-900 p-6 text-cream">
              <div className="grain pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <div className="flex items-center gap-2.5">
                  <Warehouse className="h-5 w-5 text-oak-300" />
                  <h2 className="font-display text-lg font-semibold">
                    Склад и офис: идёт аренда
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  Мы в процессе переговоров по помещению во Владимире и области.
                  Планируемый запуск склада — {site.launchIn} года. Адрес и
                  схему проезда опубликуем здесь и разошлём всем, кто оставил
                  заявку.
                </p>
                <div className="mt-4 grid gap-2.5 text-xs text-cream/70 sm:grid-cols-2">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-oak-300" />
                    {site.city}
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-oak-300" />
                    Отгрузки по графику с марта
                  </p>
                </div>
                <div className="mt-5 rounded-2xl border border-cream/12 bg-white/[0.05] p-4 text-xs leading-relaxed text-cream/55">
                  До открытия склада можно оформить предзаказ: партия
                  формируется с производства и отгружается в согласованную дату.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <LeadForm
              source="contacts-page"
              products={products.map((product) => ({ slug: product.slug, name: product.name }))}
              title="Напишите нам"
              description="Оставьте контакты и объём — перезвоним в рабочее время и ответим на вопросы."
              submitLabel="Отправить заявку"
            />
            <p className="mt-4 px-2 text-center text-xs leading-relaxed text-pine-900/45">
              Не любите формы? Позвоните: {site.phone}. Расскажем про сорт,
              сушку и сроки без презентаций.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
