import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsPreferences } from "@/components/analytics";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Персональные данные и аналитика", robots: { index: false, follow: true } };
export default function PrivacyPage() {
  return <section className="py-14"><div className="container-x max-w-3xl">
    <Link href="/" className="text-xs text-pine-900/60">Главная / Персональные данные</Link>
    <h1 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">Персональные данные и аналитика</h1>
    <div className="mt-8 space-y-5 text-sm leading-relaxed text-pine-900/70">
      <section className="rounded-2xl border border-pine-900/10 bg-white p-6"><h2 className="text-lg font-semibold text-pine-950">Заявки на продукцию</h2><p className="mt-3">Имя, телефон, email, город, выбранная продукция и комментарий нужны для обработки вашего запроса. Заявка сохраняется в системе и, при настроенной почте, отправляется ответственному за продажи на {site.email}. Эти данные не используются в рекламной аналитике.</p><p className="mt-3">Для уточнения, исправления или удаления данных напишите на <a href={`mailto:${site.email}`} className="underline">{site.email}</a> либо позвоните {site.phone}. Данные обрабатываются для связи по заявке и исполнения согласованного заказа.</p></section>
      <section className="rounded-2xl border border-pine-900/10 bg-white p-6"><h2 className="text-lg font-semibold text-pine-950">Яндекс Метрика и Google Analytics 4</h2><p className="mt-3">Если счётчики настроены, сайт предлагает включить аналитику. До согласия скрипты не загружаются. Можно отказаться: каталог, калькулятор и формы продолжат работать.</p><p className="mt-3">После согласия сервисы могут получать технические данные устройства и посещений: адрес страницы, источник перехода, действия с каталогом, факт отправки заявки и нажатия на кнопки связи. Google Analytics — внешний сервис, обработка может происходить за пределами России.</p><p className="mt-3">Сайт не передаёт в события имя, номер телефона, email или текст заявки. Вебвизор и рекламная персонализация выключены. Кабинет менеджера не отслеживается. Выбор сохраняется локально в браузере.</p><div className="mt-4"><AnalyticsPreferences /></div><p className="mt-3 text-xs">Изменение выбора останавливает последующие события с сайта, но не удаляет ранее собранные данные у сервисов.</p></section>
    </div>
  </div></section>;
}
