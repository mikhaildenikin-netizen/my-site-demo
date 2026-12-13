import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center"
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow ? (
          <p className={`eyebrow ${dark ? "text-oak-300" : "text-oak-600"}`}>{eyebrow}</p>
        ) : null}
        <h2
          className={`mt-3 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-tight ${
            dark ? "text-cream" : "text-pine-950"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-3.5 text-[15px] leading-relaxed ${
              dark ? "text-cream/60" : "text-pine-900/60"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
