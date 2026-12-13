import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";
import { getProducts } from "@/lib/products";
import { getSiteOrigin } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await getSiteOrigin();
  const products = await getProducts();
  const now = new Date();

  // Без известного домена карта сайта бессмысленна: пустой список лучше неверных URL.
  if (!origin) return [];

  const staticRoutes = ["", "/catalog", "/prices", "/calculator", "/about", "/delivery", "/contacts"].map(
    (path) => ({
      url: `${origin}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const categoryRoutes = categories.map((category) => ({
    url: `${origin}/catalog?category=${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((product) => ({
    url: `${origin}/catalog/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
