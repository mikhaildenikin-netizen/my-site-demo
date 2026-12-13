import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/seed";
import { products, type Product } from "@/db/schema";
import { seedProducts } from "@/lib/catalog";

/**
 * Если база ещё не поднята (например, во время сборки), сайт продолжает
 * работать на данных каталога из кода.
 */
const fallbackProducts: Product[] = seedProducts.map((item, index) => ({
  id: index + 1,
  slug: item.slug,
  category: item.category,
  name: item.name,
  subtitle: item.subtitle,
  description: item.description,
  species: item.species,
  grade: item.grade,
  profile: item.profile,
  thicknessMm: item.thicknessMm,
  widthMm: item.widthMm,
  lengthOptions: item.lengthOptions ?? [3000, 4000, 6000],
  pricePerM2: item.pricePerM2,
  marketPricePerM2: item.marketPricePerM2,
  moisture: item.moisture,
  imageUrl: item.imageUrl,
  badge: item.badge ?? null,
  features: item.features ?? [],
  popular: item.popular ?? false,
  inStock: item.inStock ?? true,
  sortOrder: item.sortOrder ?? 0,
  piecesPerM3: item.piecesPerM3 ?? null,
  priceBasis: item.priceBasis ?? null,
  fromSpecification: item.fromSpecification ?? false,
  priceOnRequest: item.priceOnRequest ?? false,
  packaging: item.packaging ?? null,
  createdAt: new Date(),
}));

export async function getProducts(category?: string): Promise<Product[]> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(products)
      .orderBy(asc(products.sortOrder), asc(products.id));

    if (rows.length === 0) {
      return category ? fallbackProducts.filter((product) => product.category === category) : fallbackProducts;
    }

    if (category) {
      return rows.filter((row) => row.category === category);
    }

    return rows;
  } catch (error) {
    console.error("catalog fallback used", error);
    return category
      ? fallbackProducts.filter((product) => product.category === category)
      : fallbackProducts;
  }
}

export async function getPopularProducts(limit = 6): Promise<Product[]> {
  const all = await getProducts();
  const popular = all.filter((product) => product.popular);

  if (popular.length >= limit) {
    return popular.slice(0, limit);
  }

  return [...popular, ...all.filter((product) => !product.popular)].slice(0, limit);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    await ensureSeeded();
    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);

    if (product) return product;
  } catch (error) {
    console.error("product lookup fallback used", error);
  }

  return fallbackProducts.find((product) => product.slug === slug) ?? null;
}

export function minPrice(list: Product[]): number {
  const priced = list.filter((product) => !product.priceOnRequest && product.pricePerM2 > 0);
  return priced.length ? Math.min(...priced.map((product) => product.pricePerM2)) : 0;
}

export function maxSavingPercent(list: Product[]): number {
  return list.reduce((acc, product) => {
    if (product.marketPricePerM2 <= 0) return acc;
    return Math.max(
      acc,
      Math.round((1 - product.pricePerM2 / product.marketPricePerM2) * 100),
    );
  }, 0);
}
