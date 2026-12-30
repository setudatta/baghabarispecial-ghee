import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, categories, products, productVariants, siteSettings } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST() {
  try {
    console.log("Seeding database...");

    // Create admin user
    const adminPassword = process.env.ADMIN_PASSWORD || "!&&AGllmkgII77";
    const hashedAdminPassword = await hashPassword(adminPassword);
    
    const existingAdmin = await db.select().from(users).where(eq(users.email, "anilbaghabarispecial@gmail.com"));
    
    if (existingAdmin.length === 0) {
      await db.insert(users).values({
        name: "Anil Ghosh",
        email: "anilbaghabarispecial@gmail.com",
        phone: "+8801XXXXXXXXX",
        password: hashedAdminPassword,
        role: "admin",
      });
    }

    // Create categories
    const existingCategories = await db.select().from(categories);
    let categoryId: number;

    if (existingCategories.length === 0) {
      const [cat] = await db.insert(categories).values([
        {
          name: "Ghee",
          slug: "ghee",
          description: "Authentic Baghabari Gawa Ghee",
        },
        {
          name: "Gift Packs",
          slug: "gift-packs",
          description: "Special gift packs",
        },
        {
          name: "Combo Offers",
          slug: "combo-offers",
          description: "Combo offers",
        },
      ]).returning();
      categoryId = cat.id;
    } else {
      categoryId = existingCategories[0].id;
    }

    // Create products
    const existingProducts = await db.select().from(products);
    
    if (existingProducts.length === 0) {
      const createdProducts = await db.insert(products).values([
        {
          name: "Baghabari Special Ghee - 250g",
          slug: "baghabari-special-ghee-250g",
          description: "Experience the authentic taste of Baghabari Gawa Ghee. Made from 100% pure cow milk using traditional methods. BSTI Approved.",
          shortDescription: "Authentic Baghabari Gawa Ghee 250g",
          sku: "AG-GB-250",
          price: "350",
          discountPrice: "320",
          stock: 100,
          categoryId,
          weight: "250g",
          ingredients: "100% Pure Cow Milk Cream",
          storageInfo: "Store in a cool, dry place.",
          isFeatured: true,
          isBestSeller: true,
          rating: "4.8",
          reviewCount: 156,
        },
        {
          name: "Baghabari Special Ghee - 500g",
          slug: "baghabari-special-ghee-500g",
          description: "Our most popular 500g pack. Perfect for regular household use. Made from 100% pure cow milk.",
          shortDescription: "Authentic Baghabari Gawa Ghee 500g - Best Value",
          sku: "AG-GB-500",
          price: "650",
          discountPrice: "600",
          stock: 80,
          categoryId,
          weight: "500g",
          ingredients: "100% Pure Cow Milk Cream",
          storageInfo: "Store in a cool, dry place.",
          isFeatured: true,
          isBestSeller: true,
          rating: "4.9",
          reviewCount: 234,
        },
        {
          name: "Baghabari Special Ghee - 1kg",
          slug: "baghabari-special-ghee-1kg",
          description: "Premium 1kg pack for the whole family. Excellent value and premium quality.",
          shortDescription: "Authentic Baghabari Gawa Ghee 1kg - Family Pack",
          sku: "AG-GB-1000",
          price: "1200",
          discountPrice: "1100",
          stock: 60,
          categoryId,
          weight: "1kg",
          ingredients: "100% Pure Cow Milk Cream",
          storageInfo: "Store in a cool, dry place.",
          isFeatured: true,
          rating: "4.9",
          reviewCount: 189,
        },
        {
          name: "Baghabari Special Ghee - 2kg",
          slug: "baghabari-special-ghee-2kg",
          description: "Largest 2kg pack. Perfect for large families and special occasions.",
          shortDescription: "Authentic Baghabari Gawa Ghee 2kg - Bulk Pack",
          sku: "AG-GB-2000",
          price: "2200",
          discountPrice: "2000",
          stock: 40,
          categoryId,
          weight: "2kg",
          ingredients: "100% Pure Cow Milk Cream",
          storageInfo: "Store in a cool, dry place.",
          rating: "4.8",
          reviewCount: 98,
        },
      ]).returning();

      // Create variants
      for (const product of createdProducts) {
        await db.insert(productVariants).values([
          { productId: product.id, name: "250g", sku: `${product.sku}-250`, price: "350", discountPrice: "320", stock: 100, weight: "250g" },
          { productId: product.id, name: "500g", sku: `${product.sku}-500`, price: "650", discountPrice: "600", stock: 80, weight: "500g" },
          { productId: product.id, name: "1kg", sku: `${product.sku}-1000`, price: "1200", discountPrice: "1100", stock: 60, weight: "1kg" },
          { productId: product.id, name: "2kg", sku: `${product.sku}-2000`, price: "2200", discountPrice: "2000", stock: 40, weight: "2kg" },
        ]);
      }
    }

    // Create site settings
    const existingSettings = await db.select().from(siteSettings);
    if (existingSettings.length === 0) {
      await db.insert(siteSettings).values([
        { key: "site_name", value: "Anil Ghosh's Baghabari Special Ghee" },
        { key: "currency_symbol", value: "৳" },
        { key: "delivery_dhaka", value: "80" },
        { key: "delivery_outside", value: "130" },
        { key: "free_delivery_threshold", value: "1000" },
      ]);
    }

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error) {
    console.error("Seeding error:", error);
    return NextResponse.json({ error: "Seeding failed" }, { status: 500 });
  }
}
