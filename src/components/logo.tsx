export function Logo({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl ${
          dark ? "bg-oak-400 text-pine-950" : "bg-pine-900 text-oak-300"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M3 8.5c3-2.2 6-2.2 9 0s6 2.2 9 0" />
          <path d="M3 13c3-2.2 6-2.2 9 0s6 2.2 9 0" />
          <path d="M3 17.5c3-2.2 6-2.2 9 0s6 2.2 9 0" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-semibold tracking-tight ${
            dark ? "text-cream" : "text-pine-950"
          }`}
        >
          Лесной двор
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
            dark ? "text-cream/45" : "text-pine-900/55"
          }`}
        >
          Пиломатериалы
        </span>
      </span>
    </span>
  );
}
