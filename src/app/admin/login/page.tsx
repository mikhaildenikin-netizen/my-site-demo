import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { isAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Вход в кабинет менеджера",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  if (await isAdmin()) {
    redirect("/admin");
  }

  return (
    <section className="grid min-h-[calc(100vh-180px)] place-items-center bg-sand/50 px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-pine-900/10 bg-white p-7 shadow-card sm:p-9">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pine-900 text-oak-300">
          <LockKeyhole className="h-5 w-5" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-semibold text-pine-950">
          Кабинет менеджера
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-pine-900/55">
          Заявки с сайта, статусы обработки и контакты клиентов. Доступ только
          для сотрудников.
        </p>

        <form action={loginAction} className="mt-6 space-y-4">
          <label className="block">
            <span className="field-label">Пароль</span>
            <input
              type="password"
              name="password"
              required
              autoFocus
              autoComplete="current-password"
              placeholder="••••••••"
              className="field"
            />
          </label>

          {error ? (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              Неверный пароль. Попробуйте ещё раз.
            </p>
          ) : null}

          <button type="submit" className="btn-primary w-full">
            Войти в кабинет
          </button>
        </form>

        <p className="mt-5 text-xs text-pine-900/50">Пароль доступа задаётся владельцем сайта. Настройка: ADMIN_PASSWORD.</p>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-pine-900/60 transition hover:text-pine-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          На сайт
        </Link>
      </div>
    </section>
  );
}
