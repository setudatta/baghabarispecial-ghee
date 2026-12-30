import { pgTable, foreignKey, unique, serial, varchar, integer, text, numeric, jsonb, timestamp, boolean } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const orders = pgTable("orders", {
	id: serial().primaryKey().notNull(),
	orderNumber: varchar("order_number", { length: 50 }).notNull(),
	userId: integer("user_id"),
	name: varchar({ length: 255 }).notNull(),
	phone: varchar({ length: 20 }).notNull(),
	email: varchar({ length: 255 }),
	division: varchar({ length: 100 }).notNull(),
	district: varchar({ length: 100 }).notNull(),
	upazila: varchar({ length: 100 }).notNull(),
	postalCode: varchar("postal_code", { length: 20 }),
	fullAddress: text("full_address").notNull(),
	deliveryNote: text("delivery_note"),
	subtotal: numeric({ precision: 10, scale:  2 }).notNull(),
	deliveryCharge: numeric("delivery_charge", { precision: 10, scale:  2 }).default('0').notNull(),
	discount: numeric({ precision: 10, scale:  2 }).default('0').notNull(),
	total: numeric({ precision: 10, scale:  2 }).notNull(),
	paymentMethod: varchar("payment_method", { length: 50 }).default('cod').notNull(),
	paymentStatus: varchar("payment_status", { length: 50 }).default('pending').notNull(),
	orderStatus: varchar("order_status", { length: 50 }).default('pending').notNull(),
	items: jsonb().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "orders_user_id_users_id_fk"
		}),
	unique("orders_order_number_unique").on(table.orderNumber),
]);

export const reviews = pgTable("reviews", {
	id: serial().primaryKey().notNull(),
	productId: integer("product_id").notNull(),
	userId: integer("user_id").notNull(),
	rating: integer().notNull(),
	comment: text(),
	isApproved: boolean("is_approved").default(false).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "reviews_product_id_products_id_fk"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "reviews_user_id_users_id_fk"
		}),
]);

export const coupons = pgTable("coupons", {
	id: serial().primaryKey().notNull(),
	code: varchar({ length: 50 }).notNull(),
	type: varchar({ length: 20 }).notNull(),
	value: numeric({ precision: 10, scale:  2 }).notNull(),
	minOrder: numeric("min_order", { precision: 10, scale:  2 }).default('0'),
	maxDiscount: numeric("max_discount", { precision: 10, scale:  2 }),
	usageLimit: integer("usage_limit"),
	usedCount: integer("used_count").default(0).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
	startDate: timestamp("start_date", { mode: 'string' }),
	endDate: timestamp("end_date", { mode: 'string' }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("coupons_code_unique").on(table.code),
]);

export const products = pgTable("products", {
	id: serial().primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	slug: varchar({ length: 255 }).notNull(),
	description: text(),
	shortDescription: text("short_description"),
	sku: varchar({ length: 100 }),
	price: numeric({ precision: 10, scale:  2 }).notNull(),
	discountPrice: numeric("discount_price", { precision: 10, scale:  2 }),
	stock: integer().default(0).notNull(),
	categoryId: integer("category_id"),
	image: text(),
	images: jsonb().default([]),
	ingredients: text(),
	storageInfo: text("storage_info"),
	weight: varchar({ length: 50 }),
	isFeatured: boolean("is_featured").default(false).notNull(),
	isBestSeller: boolean("is_best_seller").default(false).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
	rating: numeric({ precision: 3, scale:  2 }).default('0'),
	reviewCount: integer("review_count").default(0).notNull(),
	seoTitle: varchar("seo_title", { length: 255 }),
	seoDescription: text("seo_description"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.categoryId],
			foreignColumns: [categories.id],
			name: "products_category_id_categories_id_fk"
		}),
	unique("products_slug_unique").on(table.slug),
]);

export const categories = pgTable("categories", {
	id: serial().primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	slug: varchar({ length: 255 }).notNull(),
	description: text(),
	image: text(),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("categories_slug_unique").on(table.slug),
]);

export const siteSettings = pgTable("site_settings", {
	id: serial().primaryKey().notNull(),
	key: varchar({ length: 100 }).notNull(),
	value: text(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("site_settings_key_unique").on(table.key),
]);

export const addresses = pgTable("addresses", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	name: varchar({ length: 255 }).notNull(),
	phone: varchar({ length: 20 }).notNull(),
	email: varchar({ length: 255 }),
	division: varchar({ length: 100 }).notNull(),
	district: varchar({ length: 100 }).notNull(),
	upazila: varchar({ length: 100 }).notNull(),
	postalCode: varchar("postal_code", { length: 20 }),
	fullAddress: text("full_address").notNull(),
	isDefault: boolean("is_default").default(false).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "addresses_user_id_users_id_fk"
		}),
]);

export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	email: varchar({ length: 255 }).notNull(),
	phone: varchar({ length: 20 }),
	password: varchar({ length: 255 }).notNull(),
	role: varchar({ length: 20 }).default('customer').notNull(),
	avatar: text(),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);

export const productVariants = pgTable("product_variants", {
	id: serial().primaryKey().notNull(),
	productId: integer("product_id").notNull(),
	name: varchar({ length: 100 }).notNull(),
	sku: varchar({ length: 100 }),
	price: numeric({ precision: 10, scale:  2 }).notNull(),
	discountPrice: numeric("discount_price", { precision: 10, scale:  2 }),
	stock: integer().default(0).notNull(),
	weight: varchar({ length: 50 }),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "product_variants_product_id_products_id_fk"
		}),
]);

export const wishlist = pgTable("wishlist", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	productId: integer("product_id").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "wishlist_user_id_users_id_fk"
		}),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "wishlist_product_id_products_id_fk"
		}),
]);
