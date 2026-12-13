import "dotenv/config";
import assert from "node:assert/strict";
import { seedProducts } from "../src/lib/catalog";
import { specificationRows } from "../src/lib/specification";
import { boardVolume, getUnitPrice, roundMoney, sourceById, sourcePricePerM3 } from "../src/lib/pricing";
import { calculateBoards } from "../src/lib/calculation";
import { ensureSeeded } from "../src/db/seed";
import { db, pool } from "../src/db";
import { products } from "../src/db/schema";

async function main() {
  assert.equal(specificationRows.length, 20);
  assert.equal(seedProducts.length, 30);
  assert.equal(new Set(seedProducts.map((p) => p.slug)).size, 30);
  const specs = seedProducts.filter((p) => p.fromSpecification && !p.priceOnRequest);
  assert.equal(specs.length, 20);
  for (const p of seedProducts) {
    if (p.priceOnRequest) { assert.equal(p.pricePerM2, 0); continue; }
    assert.ok(p.priceBasis);
    assert.equal(p.pricePerM2, roundMoney(p.marketPricePerM2 * .9));
    assert.equal(p.priceBasis.ourPerM3, roundMoney(p.priceBasis.marketPerM3 * .9));
    assert.ok(sourceById(p.priceBasis.sourceId));
    if (p.fromSpecification) {
      assert.equal(p.grade, "АВ"); assert.equal(p.packaging, "Термоплёнка");
      const geometric = 1 / boardVolume(p, p.lengthOptions![0]);
      assert.ok(Math.abs(geometric - p.piecesPerM3!) < .03, p.name);
    }
  }
  const euro = sourceById("euro")!;
  assert.equal(euro.packSize, 10);
  assert.equal(sourcePricePerM3(euro), 41000);
  const first = specs[0];
  const item = { ...first, lengthOptions: first.lengthOptions!, priceBasis: first.priceBasis, slug: first.slug, name: first.name, category: first.category };
  const calc = calculateBoards(item, 1, "m3", 6000, 0)!;
  assert.equal(calc.boards, 35);
  assert.ok(calc.volume >= 1);
  assert.equal(calc.total, roundMoney(calc.boards * getUnitPrice(item, "piece", false, 6000)));
  assert.equal(calculateBoards(item, -1, "m3", 6000, 0), null);
  assert.equal(calculateBoards(item, 1, "m3", 3000, 0), null);
  assert.equal(calculateBoards(item, 1, "m3", 6000, -10), null);
  assert.equal(calculateBoards(item, Number.NaN, "m2", 6000, 0), null);
  assert.equal(calculateBoards(item, 7, "piece", 6000, 0)!.boards, 7);
  await ensureSeeded();
  const rows = await db.select().from(products);
  assert.equal(rows.filter((p) => p.fromSpecification).length, 21);
  assert.equal(rows.filter((p) => p.thicknessMm === 12.5 && p.fromSpecification).length, 2);
  assert.equal(rows.length, 30);
  console.log('PASS: 20 dimensional rows + category C + 9 preserved products; decimal sizes; source units; −10%; cube calculator; database persisted.');
  console.table(rows.filter((p) => p.fromSpecification).map((p) => ({ name: p.name, boardsPerM3: p.piecesPerM3, perM2: p.priceOnRequest ? 'request' : p.pricePerM2, perM3: p.priceBasis?.ourPerM3 })));
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => pool.end());
