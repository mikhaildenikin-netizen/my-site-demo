import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, BarChart3, Mail } from "lucide-react";
import { isAdmin } from "@/lib/admin";
import { getAnalyticsSettings } from "@/lib/integrations";
import { mailStatus } from "@/lib/mail";
import { saveAnalytics } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Почта и аналитика", robots: { index: false, follow: false } };
export default async function IntegrationsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const [analytics, query] = await Promise.all([getAnalyticsSettings(), searchParams]);
  const mail = mailStatus();
  return <section className="min-h-[70vh] bg-sand/40 py-12"><div className="container-x max-w-4xl">
    <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-pine-800"><ArrowLeft className="h-4 w-4" /> К заявкам</Link>
    <p className="eyebrow mt-7 text-oak-600">Кабинет менеджера</p>
    <h1 className="mt-2 font-display text-3xl font-semibold">Почта и аналитика</h1>
    <p className="mt-3 text-sm text-pine-900/60">Здесь показан реальный статус настроек. Секреты почты задаются только в переменных окружения сервера.</p>
    <section className="mt-7 rounded-3xl border border-pine-900/10 bg-white p-6 sm:p-8">
      <Mail className="mb-3 h-6 w-6 text-oak-600" /><h2 className="font-display text-2xl font-semibold">Уведомления о заявках</h2>
      <p className="mt-3 break-all text-sm">Получатель: <strong>{mail.recipient}</strong></p>
      <p className={`mt-4 rounded-xl px-4 py-3 text-sm ${mail.configured ? "bg-pine-50 text-pine-800" : "bg-oak-100 text-oak-700"}`}>{mail.configured ? "SMTP настроен. Статус каждой отправки виден рядом с заявкой. Настройка сама по себе не подтверждает доставку в ящик." : "Отправка пока не активна: не указаны SMTP-реквизиты. Все заявки сохраняются в кабинете."}</p>
      <ol className="mt-5 list-inside list-decimal space-y-2 text-sm leading-relaxed text-pine-900/70">
        <li>Включите двухэтапную аутентификацию почты Gmail и создайте пароль приложения.</li>
        <li>Добавьте на сервере <code>SMTP_USER</code> и <code>SMTP_PASSWORD</code>. Не используйте обычный пароль Google и не присылайте его в чат.</li>
        <li>Для Gmail: <code>SMTP_HOST=smtp.gmail.com</code>, <code>SMTP_PORT=465</code>. Отправителем будет SMTP_USER, адрес получателя уже задан.</li>
        <li>Перезапустите сайт. Заявки с пометкой «Не настроено» можно отправить кнопкой в кабинете.</li>
      </ol>
      <a className="mt-4 inline-block text-sm font-semibold underline underline-offset-4" href="https://myaccount.google.com/apppasswords" target="_blank" rel="noreferrer">Пароли приложений Google ↗</a>
    </section>
    <form action={saveAnalytics} className="mt-5 rounded-3xl border border-pine-900/10 bg-white p-6 sm:p-8">
      <BarChart3 className="mb-3 h-6 w-6 text-oak-600" /><h2 className="font-display text-2xl font-semibold">Счётчики посещаемости</h2>
      <p className="mt-3 text-sm leading-relaxed text-pine-900/65">Создайте счётчики в своих аккаунтах и укажите их ID. Без номеров сторонние скрипты не загружаются. После сохранения посетителю будет предложено разрешить аналитику.</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label><span className="field-label">Яндекс Метрика · ID счётчика</span><input className="field" name="yandexId" defaultValue={analytics.yandexId} placeholder="Номер счётчика" inputMode="numeric" maxLength={12} /><span className="mt-2 block text-xs text-pine-900/50">{analytics.yandexId ? "Номер указан" : "Не подключено — нет номера"}</span></label>
        <label><span className="field-label">Google Analytics 4 · Measurement ID</span><input className="field" name="googleId" defaultValue={analytics.googleId} placeholder="G-…" maxLength={22} /><span className="mt-2 block text-xs text-pine-900/50">{analytics.googleId ? "Идентификатор указан" : "Не подключено — нет ID"}</span></label>
      </div>
      {query.saved ? <p role="status" className="mt-4 text-sm text-pine-700">Настройки сохранены. Перезагрузите открытую страницу сайта.</p> : null}
      {query.error ? <p role="alert" className="mt-4 text-sm text-red-700">{query.error === "invalid" ? "Проверьте формат: Яндекс — цифры, Google — G- и буквы/цифры." : "База данных недоступна; настройки не сохранены."}</p> : null}
      <button className="btn-dark mt-5" type="submit">Сохранить счётчики</button>
      <p className="mt-3 text-xs text-pine-900/50">Пустое поле отключает счётчик, если он не задан в окружении. Переменные YANDEX_METRIKA_ID и GOOGLE_ANALYTICS_ID имеют приоритет.</p>
      <div className="mt-6 border-t border-pine-900/10 pt-5 text-sm leading-relaxed text-pine-900/70">
        <p className="font-semibold">После добавления ID</p>
        <ul className="mt-2 list-inside list-disc space-y-2">
          <li>В Метрике создайте JavaScript-цели: lead_submit, phone_click, email_click, whatsapp_click, calculator_request.</li>
          <li>В GA4 отметьте событие generate_lead как ключевое.</li>
          <li>В расширенной статистике GA4 отключите просмотры по изменениям истории браузера и автоматические взаимодействия с формами. Сайт отправляет просмотры сам — иначе возможны дубли.</li>
          <li>Проверьте отчёты реального времени после согласия на аналитику. Кабинет менеджера не отслеживается; Вебвизор выключен.</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-5"><a href="https://metrika.yandex.ru/" target="_blank" rel="noreferrer" className="underline underline-offset-4">Яндекс Метрика ↗</a><a href="https://analytics.google.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4">Google Analytics ↗</a></div>
      </div>
    </form>
  </div></section>;
}
