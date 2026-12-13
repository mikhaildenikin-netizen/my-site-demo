// Снимок открытых прайсов, проверенных 13.12.2026. Это не средняя цена всего рынка.
export const PRICE_CHECKED_AT = "2026-12-13";
export const DISCOUNT_PERCENT = 10;
export const PRICE_VERSION = "vladimir-specification-2026-12-13-v1";

export type PriceSource = {
  id: string;
  supplier: string;
  url: string;
  title: string;
  price: number;
  unit: "шт." | "упаковка";
  packSize: number;
  thicknessMm: number;
  widthMm: number;
  lengthMm: number;
  note?: string;
};

const pilorama = {
  supplier: "Лесопилка 33, Владимир, ул. Производственная, 14",
  url: "https://xn--33-6kctpmeczku.xn--p1ai/price_pilomaterial.htm",
};
const baza = {
  supplier: "Лесоторговая база №1 — каталог для Владимира",
  url: "https://vladimir.leskostroma.ru/pilomateriali_vladimir/stroganyj-pilomaterial/",
};

export const priceSources: PriceSource[] = [
  { id: "floor28", ...pilorama, title: "Доска пола АБ 28 × 138 × 6000", price: 893, unit: "шт.", packSize: 1, thicknessMm: 28, widthMm: 138, lengthMm: 6000 },
  { id: "floor36", supplier: "СеверЛес Владимир", url: "https://www.les33.ru/catalog/doska-pola-sosna-el/36mm-doska-pola/", title: "Доска пола АВ 36 × 140 × 6000 (рабочая ширина 135)", price: 1280, unit: "шт.", packSize: 1, thicknessMm: 36, widthMm: 140, lengthMm: 6000 },
  { id: "floor20", ...baza, title: "Доска пола АВ 20 × 90 × 2500", price: 184.5, unit: "шт.", packSize: 1, thicknessMm: 20, widthMm: 90, lengthMm: 2500 },
  { id: "imitation16", ...pilorama, title: "Имитация бруса АБ 16 × 135 × 6000", price: 596, unit: "шт.", packSize: 1, thicknessMm: 16, widthMm: 135, lengthMm: 6000 },
  { id: "imitation20", ...baza, url: "https://vladimir.leskostroma.ru/00-00001549-imitatsija-brusa-sort-av-20x135x60-lesotorgovaja-baza-1/", title: "Имитация бруса АВ 20 × 135 × 6000", price: 656, unit: "шт.", packSize: 1, thicknessMm: 20, widthMm: 135, lengthMm: 6000, note: "В открытом прайсе указано отсутствие на складе; используется только как ценовой ориентир." },
  { id: "shtil", ...pilorama, title: "Вагонка «Штиль» АБ 12,5 × 115 × 6000", price: 378, unit: "шт.", packSize: 1, thicknessMm: 12.5, widthMm: 115, lengthMm: 6000 },
  { id: "calibrated35", ...baza, title: "Доска сухая профилированная АВ 35 × 140 × 6000", price: 1205.53, unit: "шт.", packSize: 1, thicknessMm: 35, widthMm: 140, lengthMm: 6000 },
  { id: "calibrated45", ...pilorama, title: "Доска сухая строганая АБ 45 × 145 × 6000", price: 1273, unit: "шт.", packSize: 1, thicknessMm: 45, widthMm: 145, lengthMm: 6000 },
  { id: "calibrated20", ...pilorama, title: "Доска сухая строганая АБ 20 × 140 × 6000", price: 721, unit: "шт.", packSize: 1, thicknessMm: 20, widthMm: 140, lengthMm: 6000, note: "В открытом прайсе указано отсутствие на складе; цена ориентировочная." },
  { id: "euro", ...pilorama, title: "Евровагонка АБ 12,5 × 96 × 3000, 10 шт.", price: 1476, unit: "упаковка", packSize: 10, thicknessMm: 12.5, widthMm: 96, lengthMm: 3000 },
  { id: "block28", supplier: "СеверЛес Владимир", url: "https://www.les33.ru/catalog/blok-haus-sosna-el/", title: "Блок-хаус АВ 28 × 140 × 6000", price: 1053, unit: "шт.", packSize: 1, thicknessMm: 28, widthMm: 140, lengthMm: 6000 },
  { id: "block35", supplier: "СеверЛес Владимир", url: "https://www.les33.ru/catalog/blok-haus-sosna-el/", title: "Блок-хаус АВ 35 × 192 × 6000", price: 2165, unit: "шт.", packSize: 1, thicknessMm: 35, widthMm: 192, lengthMm: 6000 },
];

export type PriceBasis = {
  sourceId: string;
  checkedAt: string;
  marketPerM3: number;
  ourPerM3: number;
  isAnalogue: boolean;
  note: string;
};

export const roundMoney = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
export function sourceById(id: string) {
  return priceSources.find((item) => item.id === id);
}
export function sourcePricePerM3(source: PriceSource): number {
  const volume = source.thicknessMm * source.widthMm * source.lengthMm / 1e9;
  return roundMoney(source.price / source.packSize / volume);
}

export function makePrice(sourceId: string, thicknessMm: number, widthMm: number, lengthMm: number, grade = "АВ") {
  const source = sourceById(sourceId);
  if (!source) throw new Error(`Unknown price source: ${sourceId}`);
  const marketPerM3 = sourcePricePerM3(source);
  const marketPricePerM2 = roundMoney(marketPerM3 * thicknessMm / 1000);
  const isAnalogue = source.thicknessMm !== thicknessMm || source.widthMm !== widthMm || source.lengthMm !== lengthMm || grade !== "АВ";
  return {
    marketPricePerM2,
    pricePerM2: roundMoney(marketPricePerM2 * 0.9),
    priceBasis: {
      sourceId, checkedAt: PRICE_CHECKED_AT,
      marketPerM3,
      ourPerM3: roundMoney(marketPerM3 * 0.9),
      isAnalogue,
      note: isAnalogue
        ? "Ближайший аналог из владимирского прайса. Пересчёт по объёму и указанным габаритам; размеры, длина или сорт отличаются. Не прямое сравнение одинаковых товаров."
        : "Сопоставимый размер и сорт АВ. Пересчёт по габаритам из прайса поставщика.",
    } satisfies PriceBasis,
  };
}

export type PricedBoard = {
  thicknessMm: number; widthMm: number; lengthOptions: number[];
  pricePerM2: number; marketPricePerM2: number;
  priceBasis?: PriceBasis | null; priceOnRequest?: boolean;
};
export type PriceUnit = "m2" | "m3" | "piece";
export const unitLabels: Record<PriceUnit, string> = { m2: "м²", m3: "м³", piece: "шт." };
export function boardVolume(product: Pick<PricedBoard, "thicknessMm" | "widthMm">, lengthMm: number) {
  return product.thicknessMm * product.widthMm * lengthMm / 1e9;
}
export function getUnitPrice(product: PricedBoard, unit: PriceUnit, market = false, lengthMm = product.lengthOptions[0] ?? 0): number {
  if (product.priceOnRequest) return 0;
  if (unit === "m2") return market ? product.marketPricePerM2 : product.pricePerM2;
  const base = product.priceBasis
    ? (market ? product.priceBasis.marketPerM3 : product.priceBasis.ourPerM3)
    : ((market ? product.marketPricePerM2 : product.pricePerM2) / (product.thicknessMm / 1000));
  return roundMoney(unit === "m3" ? base : base * boardVolume(product, lengthMm));
}
export function priceDate() {
  return new Intl.DateTimeFormat("ru-RU", { timeZone: "UTC" }).format(new Date(PRICE_CHECKED_AT));
}
