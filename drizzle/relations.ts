import { relations } from "drizzle-orm/relations";
import { users, orders, products, reviews, categories, addresses, productVariants, wishlist } from "./schema";

export const ordersRelations = relations(orders, ({one}) => ({
	user: one(users, {
		fields: [orders.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	orders: many(orders),
	reviews: many(reviews),
	addresses: many(addresses),
	wishlists: many(wishlist),
}));

export const reviewsRelations = relations(reviews, ({one}) => ({
	product: one(products, {
		fields: [reviews.productId],
		references: [products.id]
	}),
	user: one(users, {
		fields: [reviews.userId],
		references: [users.id]
	}),
}));

export const productsRelations = relations(products, ({one, many}) => ({
	reviews: many(reviews),
	category: one(categories, {
		fields: [products.categoryId],
		references: [categories.id]
	}),
	productVariants: many(productVariants),
	wishlists: many(wishlist),
}));

export const categoriesRelations = relations(categories, ({many}) => ({
	products: many(products),
}));

export const addressesRelations = relations(addresses, ({one}) => ({
	user: one(users, {
		fields: [addresses.userId],
		references: [users.id]
	}),
}));

export const productVariantsRelations = relations(productVariants, ({one}) => ({
	product: one(products, {
		fields: [productVariants.productId],
		references: [products.id]
	}),
}));

export const wishlistRelations = relations(wishlist, ({one}) => ({
	user: one(users, {
		fields: [wishlist.userId],
		references: [users.id]
	}),
	product: one(products, {
		fields: [wishlist.productId],
		references: [products.id]
	}),
}));