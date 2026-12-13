import Link from "next/link";
import { AnalyticsPreferences } from "@/components/analytics";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Logo } from "@/components/logo";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-pine-950 text-cream">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            {site.tagline}. Продажи стартуют в {site.launchIn}: шпунтованная доска,
            вагонка и блок-хаус по ценам ниже рынка.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold text-cream/80 transition hover:border-oak-300 hover:text-oak-200"
            >
              <Send className="h-3.5 w-3.5" /> Telegram
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold text-cream/80 transition hover:border-oak-300 hover:text-oak-200"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-oak-300">Каталог</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/65">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="transition hover:text-cream"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/catalog?view=price" className="transition hover:text-cream">
                Прайс-лист
              </Link>
            </li>
            <li>
              <Link href="/calculator" className="transition hover:text-cream">
                Калькулятор объёма
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-oak-300">Компания</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/65">
            <li>
              <Link href="/about" className="transition hover:text-cream">
                О компании
              </Link>
            </li>
            <li>
              <Link href="/about#roadmap" className="transition hover:text-cream">
                Открытие склада
              </Link>
            </li>
            <li>
              <Link href="/delivery" className="transition hover:text-cream">
                Доставка и оплата
              </Link>
            </li>
            <li>
              <Link href="/contacts" className="transition hover:text-cream">
                Контакты
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="transition hover:text-cream">
                Вопросы и ответы
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-oak-300">Связаться</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-cream/70">
            <li>
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-3 font-semibold text-cream transition hover:text-oak-200"
              >
                <Phone className="h-4 w-4 text-oak-300" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 transition hover:text-cream"
              >
                <Mail className="h-4 w-4 text-oak-300" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oak-300" />
              <span>
                {site.city}
                <br />
                <span className="text-cream/45">
                  Склад и офис — на этапе аренды, адрес появится в марте
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.inn}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Цены предварительные; единицы указаны в прайсе</span>
            <AnalyticsPreferences />
            <Link href="/prices" className="transition hover:text-cream/80">Источники цен</Link>
            <Link href="/privacy" className="transition hover:text-cream/80">
              Персональные данные
            </Link>
            <Link href="/admin" className="transition hover:text-cream/80">
              Кабинет менеджера
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
