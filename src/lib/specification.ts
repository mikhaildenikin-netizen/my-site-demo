import type { NewProduct } from "@/db/schema";
import { makePrice } from "@/lib/pricing";

export const specificationNote = "По спецификации поставщика: «В партии допускается от 10% пиломатериала категории С». Это именно «от», не «до». Состав и долю категории С согласовываем перед заказом. Упаковка — термоплёнка.";

// Рукописные значения — шт./м³, не цены. Сохранены в точности со спецификации.
// Строки 4 и 5 документа объединены в одну категорию «Калиброванная доска».
type SpecRow = [category: string, title: string, thickness: number, width: number, length: number, pieces: number, source: string];
export const specificationRows: SpecRow[] = [
  ["shpunt", "Доска пола", 36, 136, 6000, 34.04, "floor36"],
  ["shpunt", "Доска пола", 36, 120, 6000, 38.58, "floor36"],
  ["shpunt", "Доска пола", 36, 90, 6000, 51.44, "floor36"],
  ["shpunt", "Доска пола", 28, 136, 6000, 43.76, "floor28"],
  ["shpunt", "Доска пола", 28, 120, 6000, 49.60, "floor28"],
  ["shpunt", "Доска пола", 28, 90, 6000, 66.13, "floor28"],
  ["imitatsiya", "Имитация бруса", 16, 136, 6000, 76.59, "imitation16"],
  ["imitatsiya", "Имитация бруса", 16, 136, 3000, 153.18, "imitation16"],
  ["imitatsiya", "Имитация бруса", 16, 120, 6000, 86.8, "imitation16"],
  ["imitatsiya", "Имитация бруса", 16, 120, 3000, 173.61, "imitation16"],
  ["imitatsiya", "Имитация бруса", 20, 136, 6000, 61.27, "imitation20"],
  ["imitatsiya", "Имитация бруса", 20, 136, 3000, 122.55, "imitation20"],
  ["shtil", "Доска профилированная «Штиль»", 13, 136, 6000, 94.26, "shtil"],
  ["shtil", "Доска профилированная «Штиль»", 13, 120, 6000, 106.83, "shtil"],
  ["kalibrovannaya", "Калиброванная доска", 35, 140, 6000, 34.0, "calibrated35"],
  ["kalibrovannaya", "Калиброванная доска", 45, 140, 6000, 26.45, "calibrated45"],
  ["kalibrovannaya", "Калиброванная доска", 20, 140, 6000, 59.52, "calibrated20"],
  ["kalibrovannaya", "Калиброванная доска", 16, 140, 6000, 74.40, "calibrated20"],
  ["eurovagonka", "Евровагонка", 12.5, 88, 6000, 151.51, "euro"],
  ["eurovagonka", "Евровагонка", 12.5, 120, 6000, 111.11, "euro"],
];
const images: Record<string, string> = {
  shpunt: "/images/shpunt.jpg", imitatsiya: "/images/imitatsiya.jpg",
  shtil: "/images/vagonka.jpg", eurovagonka: "/images/vagonka.jpg",
  kalibrovannaya: "/images/kalibrovannaya.jpg",
};

export const specificationProducts: NewProduct[] = specificationRows.map(([category, title, thickness, width, length, pieces, source], index) => ({
  slug: `spec-${category}-${String(thickness).replace(".", "-")}-${width}-${length}`,
  category,
  name: `${title} ${String(thickness).replace(".", ",")} × ${width} × ${length} мм`,
  subtitle: `Сорт А–В · ель / сосна · длина ${length / 1000} м · ${String(pieces).replace(".", ",")} шт./м³`,
  description: `${title} из ели и сосны, размер ${String(thickness).replace(".", ",")} × ${width} мм, длина ${length / 1000} м. Позиция перенесена из спецификации поставщика. Число досок в кубе указано по его рукописной пометке; это расчётное соотношение, а не число целых досок в упаковке. Влажность и рабочую ширину уточняем при согласовании партии.`,
  species: "Ель / сосна", grade: "АВ", profile: title,
  thicknessMm: thickness, widthMm: width, lengthOptions: [length],
  piecesPerM3: pieces, fromSpecification: true, priceOnRequest: false,
  ...makePrice(source, thickness, width, length),
  packaging: "Термоплёнка", moisture: "Уточняется по партии",
  imageUrl: images[category], badge: "По спецификации",
  features: ["Размеры по спецификации поставщика", "Сорт А–В", "Упаковка — термоплёнка", "Временный прайс: ориентир −10%"],
  popular: [0, 3, 6, 12, 14, 18].includes(index), inStock: false, sortOrder: index + 1,
}));

specificationProducts.push({
  slug: "spec-doska-category-c", category: "category-c", name: "Доска категории С",
  subtitle: "Ель / сосна · размеры и цена по запросу",
  description: "Отдельная позиция категории С из спецификации. Рукописное примечание в строке размеров не позволяет однозначно определить сечение и длину. Поэтому количество досок в кубе и цену не рассчитываем до уточнения конкретной позиции.",
  species: "Ель / сосна", grade: "С", profile: "Уточняется при заказе",
  thicknessMm: 0, widthMm: 0, lengthOptions: [], piecesPerM3: null,
  pricePerM2: 0, marketPricePerM2: 0, priceOnRequest: true, fromSpecification: true,
  packaging: "Термоплёнка", moisture: "Уточняется по партии", imageUrl: "/images/kalibrovannaya.jpg",
  badge: "По запросу", features: ["Сорт С", "Размеры и длина по согласованию", "Упаковка — термоплёнка"],
  popular: false, inStock: false, sortOrder: 21,
});
