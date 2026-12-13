import { boolean, doublePrecision, index, integer, jsonb, pgTable, serial, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import type { PriceBasis } from "@/lib/pricing";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  category: varchar("category", { length: 32 }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  subtitle: varchar("subtitle", { length: 220 }).notNull(),
  description: text("description").notNull(),
  species: varchar("species", { length: 80 }).notNull(),
  grade: varchar("grade", { length: 40 }).notNull(),
  profile: varchar("profile", { length: 80 }).notNull(),
  thicknessMm: doublePrecision("thickness_mm").notNull(),
  widthMm: integer("width_mm").notNull(),
  lengthOptions: jsonb("length_options").$type<number[]>().notNull().default([3000, 4000, 6000]),
  pricePerM2: doublePrecision("price_per_m2").notNull(),
  marketPricePerM2: doublePrecision("market_price_per_m2").notNull(),
  piecesPerM3: doublePrecision("pieces_per_m3"),
  fromSpecification: boolean("from_specification").notNull().default(false),
  priceOnRequest: boolean("price_on_request").notNull().default(false),
  priceBasis: jsonb("price_basis").$type<PriceBasis>(),
  packaging: varchar("packaging", { length: 120 }),
  moisture: varchar("moisture", { length: 80 }).notNull(),
  imageUrl: varchar("image_url", { length: 240 }).notNull(),
  badge: varchar("badge", { length: 80 }),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  popular: boolean("popular").notNull().default(false),
  inStock: boolean("in_stock").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [index("products_category_idx").on(table.category)]);

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  requestId: uuid("request_id").defaultRandom().notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  email: varchar("email", { length: 160 }),
  city: varchar("city", { length: 120 }),
  productSlug: varchar("product_slug", { length: 120 }),
  productName: varchar("product_name", { length: 180 }),
  volume: varchar("volume", { length: 80 }),
  volumeUnit: varchar("volume_unit", { length: 12 }).notNull().default("m2"),
  comment: text("comment"),
  source: varchar("source", { length: 60 }).notNull().default("site"),
  status: varchar("status", { length: 32 }).notNull().default("new"),
  emailStatus: varchar("email_status", { length: 24 }).notNull().default("pending"),
  emailError: text("email_error"),
  emailedAt: timestamp("emailed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type AnalyticsSettings = { yandexId: string; googleId: string };
export const siteSettings = pgTable("lesnoy_settings", {
  key: varchar("key", { length: 80 }).primaryKey(),
  value: jsonb("value").$type<AnalyticsSettings>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
