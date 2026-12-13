"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

const navItems = [
  { href: "/catalog", label: "Каталог" },
  { href: "/catalog?view=price", label: "Цены" },
  { href: "/calculator", label: "Калькулятор" },
  { href: "/about", label: "О нас" },
  { href: "/delivery", label: "Доставка" },
  { href: "/contacts", label: "Контакты" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-pine-950 text-cream">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[11px] tracking-wide sm:text-xs">
          <p className="flex items-center gap-2 truncate">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-oak-300" />
            <span className="truncate">
              Отгрузки с {site.launchFrom} · приём заявок и цен открыт
            </span>
          </p>
          <div className="hidden items-center gap-5 text-cream/70 sm:flex">
            <span>{site.hours}</span>
            <a href={`tel:${site.phoneHref}`} className="font-semibold text-oak-200 hover:text-oak-100">
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-pine-900/10 bg-cream/90 backdrop-blur-lg">
        <div className="container-x flex h-[68px] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} — на главную`} className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active =
                !item.href.includes("?") && pathname === item.href.split("?")[0];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-pine-900/8 text-pine-950"
                      : "text-pine-900/70 hover:bg-pine-900/5 hover:text-pine-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              className="hidden items-center gap-2 rounded-full border border-pine-900/15 px-4 py-2.5 text-sm font-semibold text-pine-950 transition hover:border-pine-900/40 sm:inline-flex lg:hidden xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-oak-600" />
              <span className="tabular-nums">{site.phone}</span>
            </a>
            <Link href="/#lead" className="btn-primary hidden !px-5 !py-2.5 text-[13px] sm:inline-flex">
              Получить прайс
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full border border-pine-900/15 text-pine-950 transition hover:bg-pine-900/5 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[104px] bottom-0 z-40 overflow-y-auto bg-cream px-5 pb-10 pt-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium text-pine-950 transition hover:bg-pine-900/5"
              >
                {item.label}
                <span className="text-oak-500">→</span>
              </Link>
            ))}
          </nav>
          <div className="mt-6 space-y-3 border-t border-pine-900/10 pt-6">
            <a href={`tel:${site.phoneHref}`} className="block text-2xl font-semibold text-pine-950">
              {site.phone}
            </a>
            <p className="text-sm text-pine-900/60">{site.hours} · {site.city}</p>
            <Link href="/#lead" onClick={() => setOpen(false)} className="btn-primary w-full">
              Получить прайс-лист
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
