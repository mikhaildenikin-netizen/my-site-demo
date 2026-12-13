export type AnalyticsConfig = { yandexId: string; googleId: string };
type YmQueue = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: YmQueue;
    __ldAnalytics?: AnalyticsConfig;
    __ldAnalyticsAllowed?: boolean;
  }
}
export function trackEvent(name: "lead_submit" | "phone_click" | "email_click" | "whatsapp_click" | "calculator_request", params: Record<string, string> = {}) {
  if (typeof window === "undefined" || !window.__ldAnalyticsAllowed || window.location.pathname.startsWith("/admin")) return;
  const config = window.__ldAnalytics;
  if (!config) return;
  // Только контролируемые параметры. Контактных данных в событиях нет.
  const safe = Object.fromEntries(Object.entries(params).filter(([key]) => ["form", "product", "category"].includes(key)).map(([key, value]) => [key, value.slice(0, 100)]));
  if (config.googleId) window.gtag?.("event", name === "lead_submit" ? "generate_lead" : name, { ...safe, send_to: config.googleId });
  if (config.yandexId) window.ym?.(Number(config.yandexId), "reachGoal", name, safe);
}
