import { getProducts } from "@/lib/products";
import { getUnitPrice, PRICE_CHECKED_AT, sourceById } from "@/lib/pricing";
import { specificationNote } from "@/lib/specification";
export const dynamic = "force-dynamic";
const cell = (value: unknown) => `"${(typeof value === "number" ? value.toLocaleString("ru-RU", { useGrouping: false, maximumFractionDigits: 6 }) : String(value ?? "")).replace(/"/g, '""')}"`;
export async function GET() {
  const products = await getProducts();
  const rows: unknown[][] = [
    ["Лесной двор", "Временный прайс", PRICE_CHECKED_AT, "Ориентир Владимира минус 10%"],
    ["Наименование", "Сорт", "Толщина, мм", "Ширина, мм", "Длины, мм", "Шт./м³ по спецификации", "Наш прайс, ₽/м²", "Наш прайс, ₽/м³", "Наш прайс, ₽/шт. (первая длина)", "Ориентир, ₽/м³", "Источник", "Методика"],
    ...products.map((p) => [p.name, p.grade, p.thicknessMm || "Уточняется", p.widthMm || "Уточняется", p.lengthOptions.join(" / "), p.piecesPerM3 ?? "", p.priceOnRequest ? "По запросу" : p.pricePerM2, p.priceOnRequest ? "По запросу" : getUnitPrice(p, "m3"), p.priceOnRequest ? "По запросу" : getUnitPrice(p, "piece"), p.priceBasis?.marketPerM3 ?? "", p.priceBasis ? sourceById(p.priceBasis.sourceId)?.url ?? "" : "", p.priceBasis?.note ?? "Размеры уточняются"]),
    [specificationNote], ["Площадь по указанной ширине, не подтверждённая рабочая площадь. Цены предварительные, доставка отдельно."],
  ];
  return new Response(`\uFEFF${rows.map((r) => r.map(cell).join(";")).join("\r\n")}`, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="lesnoy-dvor-${PRICE_CHECKED_AT}.csv"` } });
}
