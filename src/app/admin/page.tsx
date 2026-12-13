import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Download,
  Inbox,
  LogOut,
  Mail,
  Phone,
  Trash2,
} from "lucide-react";
import { deleteLead, logoutAction, updateLeadStatus } from "@/app/admin/actions";
import { isAdmin } from "@/lib/admin";
import { listLeads } from "@/lib/leads-store";
import { mailStatus } from "@/lib/mail";
import { retryLeadEmail } from "@/app/admin/integrations/actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Заявки — кабинет менеджера",
  robots: { index: false, follow: false },
};

const statusMeta: Record<string, { label: string; className: string }> = {
  new: { label: "Новая", className: "bg-oak-100 text-oak-700" },
  in_progress: { label: "В работе", className: "bg-pine-100 text-pine-800" },
  done: { label: "Обработана", className: "bg-emerald-100 text-emerald-800" },
  rejected: { label: "Отказ", className: "bg-pine-900/10 text-pine-900/60" },
};

const filters = [
  { value: "all", label: "Все" },
  { value: "new", label: "Новые" },
  { value: "in_progress", label: "В работе" },
  { value: "done", label: "Обработанные" },
  { value: "rejected", label: "Отказы" },
];

type AdminPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const { status } = await searchParams;
  const mail = mailStatus();
  const { leads: allLeads, mode } = await listLeads(300);

  const counts = {
    all: allLeads.length,
    new: allLeads.filter((lead) => lead.status === "new").length,
    in_progress: allLeads.filter((lead) => lead.status === "in_progress").length,
    done: allLeads.filter((lead) => lead.status === "done").length,
    rejected: allLeads.filter((lead) => lead.status === "rejected").length,
  } as Record<string, number>;

  const visible =
    status && status !== "all" ? allLeads.filter((lead) => lead.status === status) : allLeads;

  const dateFormat = new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="min-h-[70vh] bg-sand/40 py-10 sm:py-14">
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-oak-600">Кабинет менеджера</p>
            <h1 className="mt-2 font-display text-[clamp(1.8rem,3.8vw,2.6rem)] font-semibold text-pine-950">
              Заявки с сайта
            </h1>
            <p className="mt-2 text-sm text-pine-900/55">
              Всего {counts.all} · новых {counts.new} · в работе {counts.in_progress}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/admin/integrations" className="btn-outline !px-4 !py-2.5 text-xs">Почта и аналитика</Link>
            <a
              href="/api/admin/leads.csv"
              className="inline-flex items-center gap-2 rounded-full border border-pine-900/15 bg-white px-4 py-2.5 text-xs font-semibold text-pine-900 transition hover:border-pine-900/40"
            >
              <Download className="h-3.5 w-3.5" /> Экспорт CSV
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-pine-900/15 bg-white px-4 py-2.5 text-xs font-semibold text-pine-900 transition hover:border-pine-900/40"
            >
              На сайт <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-pine-900 px-4 py-2.5 text-xs font-semibold text-cream transition hover:bg-pine-800"
              >
                <LogOut className="h-3.5 w-3.5" /> Выйти
              </button>
            </form>
          </div>
        </div>

        <div className={`mt-6 rounded-2xl border px-5 py-4 text-sm ${mail.configured ? "border-pine-900/15 bg-pine-50" : "border-oak-300/50 bg-oak-100/60"}`}>
          <p className="font-semibold break-all">Почта для заявок: {mail.recipient}</p>
          <p className="mt-1 text-xs leading-relaxed">{mail.configured ? "SMTP настроен. У каждой заявки указан результат отправки; это подтверждение приёма письма почтовым сервером, не прочтения." : "Письма пока не отправляются: нужны SMTP-реквизиты в настройках сервера. Заявки сохраняются здесь."} <Link href="/admin/integrations" className="font-semibold underline underline-offset-4">Настроить подключение</Link></p>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = (status ?? "all") === filter.value;
            return (
              <Link
                key={filter.value}
                href={filter.value === "all" ? "/admin" : `/admin?status=${filter.value}`}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-pine-900 bg-pine-900 text-cream"
                    : "border-pine-900/15 bg-white text-pine-900/70 hover:border-pine-900/40"
                }`}
              >
                {filter.label} · {counts[filter.value] ?? 0}
              </Link>
            );
          })}
        </div>

        {mode === "file" ? (
          <p className="mt-6 rounded-2xl border border-oak-300/60 bg-oak-100/60 px-5 py-4 text-sm leading-relaxed text-pine-900/70">
            Демо-режим: база данных недоступна, заявки сохраняются в локальный
            файл <code className="font-mono text-xs">.data/leads.json</code> на
            этом компьютере.
          </p>
        ) : null}

        {visible.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-pine-900/10 bg-white px-6 py-14 text-center">
            <Inbox className="mx-auto h-10 w-10 text-pine-900/25" />
            <h2 className="mt-4 font-display text-xl font-semibold text-pine-950">
              Заявок пока нет
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-pine-900/55">
              Все формы с сайта — прайс, расчёт, доставка и карточки товаров —
              попадают сюда. Оставьте тестовую заявку, чтобы проверить поток.
            </p>
            <Link href="/#lead" className="btn-primary mt-5">
              Открыть форму на сайте
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {visible.map((lead) => {
              const meta = statusMeta[lead.status] ?? statusMeta.new;
              return (
                <article
                  key={lead.id}
                  className="rounded-3xl border border-pine-900/10 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${meta.className}`}>
                        {meta.label}
                      </span>
                      <span className="text-[11px] text-pine-900/40">
                        #{lead.id} · {dateFormat.format(lead.createdAt)}
                      </span>
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[11px] text-pine-900/50">
                        {lead.source}
                      </span>
                    </div>
                    <form action={deleteLead}>
                      <input type="hidden" name="id" value={lead.id} />
                      <button
                        type="submit"
                        aria-label="Удалить заявку"
                        className="grid h-8 w-8 place-items-center rounded-full text-pine-900/35 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </div>

                  <div className="mt-3.5 grid gap-4 md:grid-cols-[1.1fr_1fr_1fr]">
                    <div>
                      <p className="font-display text-lg font-semibold text-pine-950">{lead.name}</p>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        <a
                          href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}
                          className="inline-flex items-center gap-1.5 font-medium text-pine-800 hover:text-oak-700"
                        >
                          <Phone className="h-3.5 w-3.5" /> {lead.phone}
                        </a>
                        {lead.email ? (
                          <a
                            href={`mailto:${lead.email}`}
                            className="inline-flex items-center gap-1.5 text-pine-900/60 hover:text-pine-900"
                          >
                            <Mail className="h-3.5 w-3.5" /> {lead.email}
                          </a>
                        ) : null}
                      </div>
                      {lead.city ? (
                        <p className="mt-1 text-xs text-pine-900/45">Город: {lead.city}</p>
                      ) : null}
                    </div>

                    <div className="text-sm">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-pine-900/40">
                        Интерес
                      </p>
                      <p className="mt-1 font-medium text-pine-900/80">
                        {lead.productName ?? "Подбор по объекту"}
                      </p>
                      {lead.volume ? (
                        <p className="mt-0.5 text-xs text-pine-900/50">Количество: {lead.volume} {lead.volumeUnit === "m3" ? "м³" : lead.volumeUnit === "piece" ? "шт." : "м²"}</p>
                      ) : null}
                    </div>

                    <div className="text-sm">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-pine-900/40">
                        Комментарий
                      </p>
                      <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-pine-900/60">
                        {lead.comment ?? "—"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-cream px-4 py-3 text-xs">
                    <div><p className="font-semibold">Письмо: {{ sent: "Принято почтовым сервером", pending: "Ожидает отправки", not_configured: "Не настроено", failed: "Ошибка отправки", sending: "Отправляется" }[lead.emailStatus] ?? lead.emailStatus}</p>{lead.emailError ? <p className="mt-1 max-w-xl text-pine-900/55">{lead.emailError}</p> : null}{lead.emailedAt ? <p className="mt-1 text-pine-900/50">{dateFormat.format(lead.emailedAt)}</p> : null}</div>
                    {!["sent", "sending"].includes(lead.emailStatus) ? <form action={retryLeadEmail}><input type="hidden" name="id" value={lead.id} /><input type="hidden" name="mode" value={mode} /><button type="submit" disabled={!mail.configured} className="rounded-full border border-pine-900/20 px-3 py-2 font-semibold disabled:opacity-40">Повторить отправку</button></form> : null}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-pine-900/8 pt-4">
                    {Object.entries(statusMeta).map(([value, item]) => (
                      <form key={value} action={updateLeadStatus}>
                        <input type="hidden" name="id" value={lead.id} />
                        <input type="hidden" name="status" value={value} />
                        <button
                          type="submit"
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                            lead.status === value
                              ? "border-pine-900 bg-pine-900 text-cream"
                              : "border-pine-900/15 text-pine-900/60 hover:border-pine-900/40"
                          }`}
                        >
                          {item.label}
                        </button>
                      </form>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
