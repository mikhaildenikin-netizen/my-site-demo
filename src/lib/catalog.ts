import type { NewProduct } from "@/db/schema";
import { specificationProducts } from "@/lib/specification";
import { makePrice } from "@/lib/pricing";

export type CategorySlug = "shpunt" | "vagonka" | "blokhaus" | "imitatsiya" | "shtil" | "kalibrovannaya" | "eurovagonka" | "category-c";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  imageUrl: string;
};

export const categories: Category[] = [
  { slug: "shpunt", name: "Доска пола", shortName: "Доска пола", tagline: "Шпунтованная доска", description: "Сечения 28 и 36 мм из спецификации, длина 6 м. Также доступны ранее добавленные размеры.", imageUrl: "/images/shpunt.jpg" },
  { slug: "imitatsiya", name: "Имитация бруса", shortName: "Имитация бруса", tagline: "Для стен и фасада", description: "Толщина 16 и 20 мм, ширина 120 и 136 мм. Длины 3 и 6 м, сорт А–В.", imageUrl: "/images/imitatsiya.jpg" },
  { slug: "shtil", name: "Доска «Штиль»", shortName: "Штиль", tagline: "Профилированная доска", description: "Толщина 13 мм, ширина 120 и 136 мм, длина 6 м. Ель и сосна, сорт А–В.", imageUrl: "/images/vagonka.jpg" },
  { slug: "kalibrovannaya", name: "Калиброванная доска", shortName: "Калиброванная", tagline: "Точные размеры", description: "Сечения 16, 20, 35 и 45 × 140 мм, длина 6 м. Упаковка в термоплёнку.", imageUrl: "/images/kalibrovannaya.jpg" },
  { slug: "eurovagonka", name: "Евровагонка", shortName: "Евровагонка", tagline: "Внутренняя отделка", description: "12,5 × 88 и 12,5 × 120 мм, длина 6 м. Ель и сосна, сорт А–В.", imageUrl: "/images/vagonka.jpg" },
  { slug: "blokhaus", name: "Блок-хаус", shortName: "Блок-хаус", tagline: "Фасад с видом бревна", description: "Доска с округлой лицевой стороной. Ранее добавленный ассортимент с обновлённым временным прайсом.", imageUrl: "/images/blokhaus.jpg" },
  { slug: "vagonka", name: "Вагонка — другие размеры", shortName: "Другая вагонка", tagline: "Штиль и софтлайн", description: "Ранее добавленные размеры вагонки. Наличие и сорт уточняем при заказе.", imageUrl: "/images/vagonka.jpg" },
  { slug: "category-c", name: "Доска категории С", shortName: "Категория С", tagline: "По запросу", description: "Позиция из спецификации поставщика. Сечение, длина и цена согласовываются отдельно.", imageUrl: "/images/kalibrovannaya.jpg" },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? "Пиломатериалы";
}

const commonFeatures = [
  "Камерная сушка 12–14 %",
  "Строжка в 4 стороны",
  "Геометрия ±1 мм",
  "Отгрузка от 1 м²",
];

const legacySeedProducts: NewProduct[] = [
  {
    slug: "shpunt-28-135-a",
    category: "shpunt",
    name: "Доска шпунтованная 28 × 135 мм",
    subtitle: "Сорт А, ель/сосна. Пол и тёплый пол, веранда, терраса",
    description:
      "Сухая строганая доска с замком «гребень-паз» для финишного покрытия пола. Сорт А — без выпадающих сучков и синевы, ровная лицевая сторона. После камерной сушки до 12–14 % доска не ведёт: замок закрывается плотно, щелей на покрытии нет. Длина в партии 3, 4 или 6 метров.",
    species: "Ель / сосна",
    grade: "А",
    profile: "Шпунт: гребень-паз",
    thicknessMm: 28,
    widthMm: 135,
    lengthOptions: [3000, 4000, 6000],
    pricePerM2: 690,
    marketPricePerM2: 890,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/shpunt.jpg",
    badge: "Хит спроса",
    features: [
      "Сорт А: мелкие здоровые сучки",
      "Шип-паз по всей длине",
      "Лицевая сторона шлифована",
      ...commonFeatures.slice(3),
    ],
    popular: true,
    sortOrder: 10,
  },
  {
    slug: "shpunt-36-145-ab",
    category: "shpunt",
    name: "Доска шпунтованная 36 × 145 мм",
    subtitle: "Сорт АВ, ель/сосна. Высокая нагрузка и общественные зоны",
    description:
      "Усиленная шпунтованная доска для помещений с высокой проходимостью, террас и веранд. Толщина 36 мм держит пролёт без прогиба, замок обеспечивает ровное покрытие без крепежа в лицо. Влажность после сушки 12–14 %.",
    species: "Ель / сосна",
    grade: "АВ",
    profile: "Шпунт: гребень-паз",
    thicknessMm: 36,
    widthMm: 145,
    lengthOptions: [3000, 4000, 6000],
    pricePerM2: 790,
    marketPricePerM2: 1010,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/shpunt.jpg",
    badge: "Для нагрузки",
    features: [
      "Толщина 36 мм под лаги 400 мм",
      "Сучки здоровые, без выпада",
      "Подходит для шлифовки и лака",
      "Партии до 500 м²",
    ],
    popular: true,
    sortOrder: 20,
  },
  {
    slug: "shpunt-20-95-v",
    category: "shpunt",
    name: "Доска шпунтованная 20 × 95 мм",
    subtitle: "Сорт В, ель/сосна. Бюджетное покрытие и обшивка",
    description:
      "Экономичный шпунт для дач, хозяйственных построек, чердаков и обшивки. Допускаются сучки и цветовые отличия — при этом замок и геометрия проверены, сушка камерная. Самый доступный формат покрытия без щелей.",
    species: "Ель / сосна",
    grade: "В",
    profile: "Шпунт: гребень-паз",
    thicknessMm: 20,
    widthMm: 95,
    lengthOptions: [2000, 3000, 4000],
    pricePerM2: 460,
    marketPricePerM2: 590,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/shpunt.jpg",
    badge: "Выгодная цена",
    features: [
      "Рабочий сорт для бюджетных задач",
      "Замок проверяется на сборке",
      "Подходит под покраску",
      "Сборные партии от 1 м²",
    ],
    popular: false,
    sortOrder: 30,
  },
  {
    slug: "vagonka-shtil-14-90-a",
    category: "vagonka",
    name: "Вагонка «Штиль» 14 × 90 мм",
    subtitle: "Сорт А, ель/сосна. Жилые комнаты, балконы, потолки",
    description:
      "Классическая вагонка «штиль» с ровной строжкой и чистым сортом А: минимум сучков, без смоляных карманов и синевы. Монтируется в замок, подходит под лак, масло и покраску. Идеальна для внутренней отделки дома и бани (кроме парной при высоких температурах).",
    species: "Ель / сосна",
    grade: "А",
    profile: "Штиль, шип-паз",
    thicknessMm: 14,
    widthMm: 90,
    lengthOptions: [2000, 3000, 4000],
    pricePerM2: 520,
    marketPricePerM2: 660,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/vagonka.jpg",
    badge: "Хит спроса",
    features: [
      "Сорт А без синевы",
      "Лицевая поверхность шлифована",
      "Монтаж в замок, без щелей",
      "Идеальна под лак и масло",
    ],
    popular: true,
    sortOrder: 40,
  },
  {
    slug: "vagonka-softline-16-110-ab",
    category: "vagonka",
    name: "Вагонка «Софтлайн» 16 × 110 мм",
    subtitle: "Сорт АВ, ель/сосна. Широкий профиль, сауны и фасады",
    description:
      "Широкий профиль «софтлайн» со скруглённой геометрией — смотрится современнее «штиля» и собирается быстрее за счёт ширины 110 мм. Сорт АВ допускает мелкие сучки и лёгкую неоднородность тона, которые уходят после тонировки.",
    species: "Ель / сосна",
    grade: "АВ",
    profile: "Софтлайн, шип-паз",
    thicknessMm: 16,
    widthMm: 110,
    lengthOptions: [3000, 4000, 6000],
    pricePerM2: 560,
    marketPricePerM2: 710,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/vagonka.jpg",
    badge: "Для сауны",
    features: [
      "Ширина 110 мм — меньше стыков",
      "Скруглённые рёбра",
      "Сучки здоровые, светлые",
      "Отгрузка от 1 м²",
    ],
    popular: true,
    sortOrder: 50,
  },
  {
    slug: "vagonka-shtil-12-82-v",
    category: "vagonka",
    name: "Вагонка «Штиль» 12 × 82 мм",
    subtitle: "Сорт В, ель/сосна. Дачи, кладовые, подсобные помещения",
    description:
      "Бюджетный формат вагонки для дач, хозблоков, гаражей и черновой отделки. Сорт В: допустимы сучки и цветовые отличия. При этом доска сухая и строганая — покрытие собирается ровно и без волн.",
    species: "Ель / сосна",
    grade: "В",
    profile: "Штиль, шип-паз",
    thicknessMm: 12,
    widthMm: 82,
    lengthOptions: [2000, 3000, 4000],
    pricePerM2: 380,
    marketPricePerM2: 490,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/vagonka.jpg",
    badge: "Лучшая цена",
    features: [
      "Рабочая геометрия и замок",
      "Без гнили и плесени",
      "Для дач и хозпостроек",
      "Цена от 380 ₽/м²",
    ],
    popular: false,
    sortOrder: 60,
  },
  {
    slug: "blokhaus-28-140-a",
    category: "blokhaus",
    name: "Блок-хаус 28 × 140 мм",
    subtitle: "Сорт А, ель/сосна. Фасад с видом бревна",
    description:
      "Профилированная доска с выпуклой лицевой стороной повторяет поверхность оцилиндрованного бревна. Сорт А — чистый фасад без синевы, ровная окружность. Толщина 28 мм подходит для фасада, фронтонов и внутренней отделки в стиле шале.",
    species: "Ель / сосна",
    grade: "А",
    profile: "Блок-хаус, округлый",
    thicknessMm: 28,
    widthMm: 140,
    lengthOptions: [3000, 4000, 6000],
    pricePerM2: 820,
    marketPricePerM2: 1020,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/blokhaus.jpg",
    badge: "Хит спроса",
    features: [
      "Сорт А без синевы",
      "Радиус без «ступенек»",
      "Подходит под антисептик и краску",
      "Партии до 300 м²",
    ],
    popular: true,
    sortOrder: 70,
  },
  {
    slug: "blokhaus-36-190-ab",
    category: "blokhaus",
    name: "Блок-хаус 36 × 190 мм",
    subtitle: "Сорт АВ, ель/сосна. Премиальный фасад и большие площади",
    description:
      "Широкий блок-хаус для фасадов большой площади: 190 мм дают выраженный рельеф и меньше горизонтальных стыков. Толщина 36 мм держит утеплённый фасад и перепады температур. Сорт АВ — здоровые сучки, ровная строжка.",
    species: "Ель / сосна",
    grade: "АВ",
    profile: "Блок-хаус, округлый",
    thicknessMm: 36,
    widthMm: 190,
    lengthOptions: [3000, 4000, 6000],
    pricePerM2: 940,
    marketPricePerM2: 1180,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/blokhaus.jpg",
    badge: "Для фасада",
    features: [
      "Ширина 190 мм — меньше стыков",
      "Толщина 36 мм",
      "Стабильная геометрия после сушки",
      "Доставка по РФ",
    ],
    popular: true,
    sortOrder: 80,
  },
  {
    slug: "blokhaus-20-90-v",
    category: "blokhaus",
    name: "Блок-хаус 20 × 90 мм",
    subtitle: "Сорт В, ель/сосна. Бюджетный фасад и интерьер",
    description:
      "Доступный блок-хаус для отделки фронтонов, бань, хозпостроек и интерьеров в стиле шале с ограниченным бюджетом. Сорт В: допустимы сучки и отличия тона — после покраски фасад выглядит однородно.",
    species: "Ель / сосна",
    grade: "В",
    profile: "Блок-хаус, округлый",
    thicknessMm: 20,
    widthMm: 90,
    lengthOptions: [2000, 3000, 4000],
    pricePerM2: 620,
    marketPricePerM2: 790,
    moisture: "Камерная сушка, 12–14 %",
    imageUrl: "/images/blokhaus.jpg",
    badge: "Выгодная цена",
    features: [
      "Самый доступный фасадный профиль",
      "Замок проверен на сборке",
      "Под покраску и антисептик",
      "Отгрузка от 1 м²",
    ],
    popular: false,
    sortOrder: 90,
  },
];

// Ранее добавленные позиции сохраняем, цены пересчитываем по местным аналогам.
export const seedProducts: NewProduct[] = [
  ...specificationProducts,
  ...legacySeedProducts.map((item): NewProduct => {
    const source = item.category === "shpunt"
      ? (item.thicknessMm >= 35 ? "floor36" : item.thicknessMm >= 28 ? "floor28" : "floor20")
      : item.category === "blokhaus" ? (item.thicknessMm >= 35 ? "block35" : "block28") : "shtil";
    return {
      ...item, ...makePrice(source, item.thicknessMm, item.widthMm, item.lengthOptions?.[0] ?? 6000, item.grade),
      sortOrder: 100 + (item.sortOrder ?? 0), popular: false,
      badge: "Временный прайс", fromSpecification: false, priceOnRequest: false,
      features: (item.features ?? []).filter((f) => !f.startsWith("Цена от")),
    };
  }),
];

export function discountPercent(price: number, marketPrice: number): number {
  if (marketPrice <= 0) return 0;
  return Math.round((1 - price / marketPrice) * 100);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(value);
}

export function formatDimensions(thicknessMm: number, widthMm: number): string {
  return thicknessMm > 0 && widthMm > 0 ? `${formatPrice(thicknessMm)} × ${widthMm} мм` : "Размеры по запросу";
}
