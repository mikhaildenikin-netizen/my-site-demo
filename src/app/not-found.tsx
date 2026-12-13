import Link from "next/link";
import { ArrowLeft, Ruler } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-sand/40 px-5 py-16">
      <div className="max-w-lg text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-pine-900 text-oak-300">
          <Ruler className="h-6 w-6" />
        </span>
        <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-tight text-pine-950">
          Такой позиции нет в каталоге
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-pine-900/60">
          Возможно, страница переехала или позиция ещё не добавлена. Посмотрите
          каталог — там шпунтованная доска, вагонка и блок-хаус с ценами.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/catalog" className="btn-primary">
            Перейти в каталог
          </Link>
          <Link href="/" className="btn-outline">
            <ArrowLeft className="h-4 w-4" />
            На главную
          </Link>
        </div>
      </div>
    </section>
  );
}
