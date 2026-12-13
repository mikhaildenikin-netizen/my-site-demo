import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { seedProducts } from "@/lib/catalog";

const state = globalThis as typeof globalThis & { __lesnoySpecificationSeed?: Promise<void> };
async function runSeed() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(58432109)`);
    const existing = await tx.select().from(products);
    const bySlug = new Map(existing.map((row) => [row.slug, row]));
    for (const item of seedProducts) {
      const row = bySlug.get(item.slug);
      if (!row) {
        await tx.insert(products).values(item).onConflictDoNothing();
      } else if (!row.priceBasis && !row.priceOnRequest) {
        // Однократное обновление старого прайса; не перезаписывает будущие ручные правки.
        await tx.update(products).set({
          pricePerM2: item.pricePerM2, marketPricePerM2: item.marketPricePerM2,
          priceBasis: item.priceBasis ?? null, piecesPerM3: item.piecesPerM3 ?? null,
          fromSpecification: item.fromSpecification ?? false,
          priceOnRequest: item.priceOnRequest ?? false, packaging: item.packaging ?? null,
          badge: item.badge, popular: item.popular, sortOrder: item.sortOrder,
          features: item.features,
        }).where(eq(products.id, row.id));
      }
    }
  });
}
export function ensureSeeded(): Promise<void> {
  if (!state.__lesnoySpecificationSeed) {
    state.__lesnoySpecificationSeed = runSeed().catch((error) => {
      state.__lesnoySpecificationSeed = undefined;
      throw error;
    });
  }
  return state.__lesnoySpecificationSeed;
}
