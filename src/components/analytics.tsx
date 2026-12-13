"use client";

import Script from "next/script";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent, type AnalyticsConfig } from "@/lib/analytics-client";

const CONSENT_KEY = "lesnoy-analytics-consent-v1";
export function Analytics() {
  const pathname = usePathname();
  const search = useSearchParams();
  const isPrivate = pathname.startsWith("/admin") || pathname.startsWith("/api");
  const [config, setConfig] = useState<AnalyticsConfig | null>(null);
  const [consent, setConsent] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const initialized = useRef("");
  const lastPage = useRef("");
  const hasCounters = Boolean(config?.googleId || config?.yandexId);
  const active = hasCounters && consent === "accepted" && !isPrivate;

  useEffect(() => {
    try { setConsent(localStorage.getItem(CONSENT_KEY)); } catch { /* blocked storage */ }
    const show = () => setShowSettings(true);
    window.addEventListener("lesnoy-privacy-settings", show);
    return () => window.removeEventListener("lesnoy-privacy-settings", show);
  }, []);

  useEffect(() => {
    if (isPrivate) return;
    const controller = new AbortController();
    fetch("/api/analytics", { signal: controller.signal }).then((r) => r.ok ? r.json() : null)
      .then((data: AnalyticsConfig | null) => { if (data) setConfig(data); })
      .catch(() => {});
    return () => controller.abort();
  }, [isPrivate]);

  useEffect(() => {
    if (!config) return;
    window.__ldAnalyticsAllowed = active;
    if (config.googleId) (window as unknown as Record<string, unknown>)[`ga-disable-${config.googleId}`] = !active;
    if (!active) {
      if (initialized.current && config.yandexId) window.ym?.(Number(config.yandexId), "destruct");
      initialized.current = "";
      lastPage.current = "";
      if (consent === "declined") window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied" });
      return;
    }
    const key = `${config.googleId}:${config.yandexId}`;
    if (initialized.current === key) return;
    window.__ldAnalytics = config;
    if (config.googleId) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function (..._args: unknown[]) { window.dataLayer!.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date());
      window.gtag("config", config.googleId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    }
    if (config.yandexId) {
      if (!window.ym) {
        window.ym = function (...args: unknown[]) { window.ym!.a = window.ym!.a || []; window.ym!.a.push(args); };
        window.ym.l = Date.now();
      }
      window.ym(Number(config.yandexId), "init", { defer: true, clickmap: true, trackLinks: false, accurateTrackBounce: true, webvisor: false });
    }
    initialized.current = key;
  }, [config, active, consent]);

  useEffect(() => {
    if (!active || !config) return;
    // Не передаём произвольные query-параметры, которые могут содержать контакты.
    const safeSearch = new URLSearchParams();
    for (const key of ["category", "view"]) {
      const value = search.get(key);
      if (value && /^[a-z0-9-]{1,40}$/.test(value)) safeSearch.set(key, value);
    }
    const current = `${window.location.origin}${pathname}${safeSearch.size ? `?${safeSearch}` : ""}`;
    if (lastPage.current === current) return;
    const previous = lastPage.current;
    const timer = setTimeout(() => {
      const referrer = previous || (() => { try { const url = new URL(document.referrer); return `${url.origin}${url.pathname}`; } catch { return ""; } })();
      if (config.googleId) window.gtag?.("event", "page_view", { page_location: current, page_title: document.title, page_referrer: referrer, send_to: config.googleId });
      if (config.yandexId) window.ym?.(Number(config.yandexId), "hit", current, { title: document.title, referer: referrer });
      lastPage.current = current;
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname, search, active, config]);

  useEffect(() => {
    if (!active) return;
    const handler = (event: MouseEvent) => {
      const element = event.target instanceof Element ? event.target.closest("a") : null;
      const href = element?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("phone_click");
      else if (href.startsWith("mailto:")) trackEvent("email_click");
      else if (href.startsWith("https://wa.me/")) trackEvent("whatsapp_click");
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [active]);

  function choose(value: string) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch { /* consent remains in memory */ }
    setConsent(value);
    setShowSettings(false);
  }

  if (isPrivate) return null;
  return <>
    {active && config?.googleId ? <Script id="lesnoy-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${config.googleId}`} strategy="afterInteractive" /> : null}
    {active && config?.yandexId ? <Script id="lesnoy-metrika" src="https://mc.yandex.ru/metrika/tag.js" strategy="afterInteractive" /> : null}
    {((hasCounters && !consent) || showSettings) ? (
      <section aria-label="Настройки аналитики" className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-pine-900/15 bg-cream p-5 text-ink shadow-soft sm:flex sm:items-center sm:gap-5">
        <div className="flex-1 text-xs leading-relaxed">{hasCounters ? "Разрешить Яндекс Метрику и Google Analytics? Они помогают понять, какие товары интересны. Формы и каталог работают и без аналитики." : "Счётчики пока не настроены. Аналитика не собирается."} <Link href="/privacy" className="underline underline-offset-2">Подробнее</Link></div>
        <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">{hasCounters ? <>
          <button type="button" onClick={() => choose("declined")} className="btn-outline !px-4 !py-2 text-xs">Без аналитики</button>
          <button type="button" onClick={() => choose("accepted")} className="btn-dark !px-4 !py-2 text-xs">Разрешить</button></> : <button type="button" onClick={() => setShowSettings(false)} className="btn-dark !px-4 !py-2 text-xs">Понятно</button>}
        </div>
      </section>
    ) : null}
  </>;
}

export function AnalyticsPreferences() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("lesnoy-privacy-settings"))} className="text-xs underline underline-offset-4">Настройки аналитики</button>;
}
