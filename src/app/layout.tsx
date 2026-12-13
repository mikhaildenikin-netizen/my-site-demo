import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { Analytics } from "@/components/analytics";
import { site } from "@/lib/site";
import { getSiteOrigin } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const origin = await getSiteOrigin();

  return {
    ...(origin ? { metadataBase: new URL(origin) } : {}),
    title: {
      default: `${site.name} — шпунтованная доска, вагонка и блок-хаус`,
      template: `%s · ${site.name}`,
    },
    description: site.description,
    keywords: [
      "доска шпунтованная",
      "имитация бруса Владимир",
      "калиброванная доска",
      "евровагонка",
      "вагонка штиль",
      "блок-хаус",
      "пиломатериалы Владимир",
    ],
    openGraph: {
      type: "website",
      locale: "ru_RU",
      title: `${site.name} — пиломатериалы во Владимире`,
      description: site.description,
      siteName: site.name,
      images: [{ url: "/images/hero.jpg", width: 1248, height: 832, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — пиломатериалы во Владимире`,
      description: site.description,
      images: ["/images/hero.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
