import { db } from "@/db";
import { users, categories, products, productVariants, siteSettings } from "@/db/schema";
import { hashPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = process.env.ADMIN_PASSWORD || "!&&AGllmkgII77";
  const hashedAdminPassword = await hashPassword(adminPassword);
  
  const existingAdmin = await db.select().from(users).where(eq(users.email, "anilbaghabarispecial@gmail.com"));
  
  if (existingAdmin.length === 0) {
    await db.insert(users).values({
      name: "Anil Ghosh Admin",
      email: "anilbaghabarispecial@gmail.com",
      phone: "+8801XXXXXXXXX",
      password: hashedAdminPassword,
      role: "admin",
    });
    console.log("Admin user created");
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
        description: "Special gift packs for festivals and occasions",
      },
      {
        name: "Combo Offers",
        slug: "combo-offers",
        description: "Combo offers and special deals",
      },
    ]).returning();
    categoryId = cat.id;
    console.log("Categories created");
  } else {
    categoryId = existingCategories[0].id;
  }

  // Create products
  const existingProducts = await db.select().from(products);
  
  if (existingProducts.length === 0) {
    const createdProducts = await db.insert(products).values([
      {
        name: "Anil Ghosh's Baghabari Special Ghee - 250g",
        slug: "baghabari-special-ghee-250g",
        description: "Experience the authentic taste of Baghabari Gawa Ghee. Our 250g pack is perfect for trying our premium quality ghee. Made from 100% pure cow milk using traditional methods, this ghee carries the rich heritage of Baghabari. BSTI Approved (BDS 908:2012). Each jar is crafted with care to deliver the golden, aromatic ghee that has been loved since 1992.",
        shortDescription: "Authentic Baghabari Gawa Ghee 250g - Pure & Hygienic",
        sku: "AG-GB-250",
        price: "350",
        discountPrice: "320",
        stock: 100,
        categoryId,
        weight: "250g",
        ingredients: "100% Pure Cow Milk Cream (Malai)",
        storageInfo: "Store in a cool, dry place. Keep refrigerated after opening. Use a clean, dry spoon.",
        isFeatured: true,
        isBestSeller: true,
        rating: "4.8",
        reviewCount: 156,
        seoTitle: "Baghabari Special Ghee 250g - Anil Ghosh's Authentic Gawa Ghee",
        seoDescription: "Buy authentic Baghabari Gawa Ghee 250g pack online. 100% pure, BSTI approved, since 1992.",
      },
      {
        name: "Anil Ghosh's Baghabari Special Ghee - 500g",
        slug: "baghabari-special-ghee-500g",
        description: "Our most popular 500g pack of authentic Baghabari Gawa Ghee. Perfect for regular household use. Made from 100% pure cow milk using traditional Baghabari methods. This ghee adds a rich, nutty flavor to your cooking and is ideal for making traditional Bengali sweets and curries. BSTI Approved (BDS 908:2012).",
        shortDescription: "Authentic Baghabari Gawa Ghee 500g - Best Value",
        sku: "AG-GB-500",
        price: "650",
        discountPrice: "600",
        stock: 80,
        categoryId,
        weight: "500g",
        ingredients: "100% Pure Cow Milk Cream (Malai)",
        storageInfo: "Store in a cool, dry place. Keep refrigerated after opening. Use a clean, dry spoon.",
        isFeatured: true,
        isBestSeller: true,
        rating: "4.9",
        reviewCount: 234,
        seoTitle: "Baghabari Special Ghee 500g - Anil Ghosh's Authentic Gawa Ghee",
        seoDescription: "Buy authentic Baghabari Gawa Ghee 500g pack online. 100% pure, BSTI approved, best value.",
      },
      {
        name: "Anil Ghosh's Baghabari Special Ghee - 1kg",
        slug: "baghabari-special-ghee-1kg",
        description: "Premium 1kg pack of authentic Baghabari Gawa Ghee for the whole family. This larger pack offers excellent value while maintaining the same premium quality. Made from 100% pure cow milk using traditional methods passed down through generations. Perfect for large families and special occasions. BSTI Approved (BDS 908:2012).",
        shortDescription: "Authentic Baghabari Gawa Ghee 1kg - Family Pack",
        sku: "AG-GB-1000",
        price: "1200",
        discountPrice: "1100",
        stock: 60,
        categoryId,
        weight: "1kg",
        ingredients: "100% Pure Cow Milk Cream (Malai)",
        storageInfo: "Store in a cool, dry place. Keep refrigerated after opening. Use a clean, dry spoon.",
        isFeatured: true,
        isBestSeller: false,
        rating: "4.9",
        reviewCount: 189,
        seoTitle: "Baghabari Special Ghee 1kg - Anil Ghosh's Authentic Gawa Ghee",
        seoDescription: "Buy authentic Baghabari Gawa Ghee 1kg pack online. Family pack, 100% pure, BSTI approved.",
      },
      {
        name: "Anil Ghosh's Baghabari Special Ghee - 2kg",
        slug: "baghabari-special-ghee-2kg",
        description: "Our largest 2kg pack of authentic Baghabari Gawa Ghee. Perfect for large families, restaurants, and special occasions like weddings and festivals. This premium ghee carries the authentic taste of Baghabari that has been loved since 1992. BSTI Approved (BDS 908:2012).",
        shortDescription: "Authentic Baghabari Gawa Ghee 2kg - Bulk Pack",
        sku: "AG-GB-2000",
        price: "2200",
        discountPrice: "2000",
        stock: 40,
        categoryId,
        weight: "2kg",
        ingredients: "100% Pure Cow Milk Cream (Malai)",
        storageInfo: "Store in a cool, dry place. Keep refrigerated after opening. Use a clean, dry spoon.",
        isFeatured: false,
        isBestSeller: false,
        rating: "4.8",
        reviewCount: 98,
        seoTitle: "Baghabari Special Ghee 2kg - Anil Ghosh's Authentic Gawa Ghee",
        seoDescription: "Buy authentic Baghabari Gawa Ghee 2kg pack online. Bulk pack, 100% pure, BSTI approved.",
      },
    ]).returning();

    console.log(`${createdProducts.length} products created`);

    // Create variants for each product
    for (const product of createdProducts) {
      const basePrice = parseFloat(product.price);
      await db.insert(productVariants).values([
        {
          productId: product.id,
          name: "250g",
          sku: `${product.sku}-250`,
          price: "350",
          discountPrice: "320",
          stock: 100,
          weight: "250g",
        },
        {
          productId: product.id,
          name: "500g",
          sku: `${product.sku}-500`,
          price: "650",
          discountPrice: "600",
          stock: 80,
          weight: "500g",
        },
        {
          productId: product.id,
          name: "1kg",
          sku: `${product.sku}-1000`,
          price: "1200",
          discountPrice: "1100",
          stock: 60,
          weight: "1kg",
        },
        {
          productId: product.id,
          name: "2kg",
          sku: `${product.sku}-2000`,
          price: "2200",
          discountPrice: "2000",
          stock: 40,
          weight: "2kg",
        },
      ]);
    }
    console.log("Product variants created");
  }

  // Create site settings
  const existingSettings = await db.select().from(siteSettings);
  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values([
      { key: "site_name", value: "Anil Ghosh's Baghabari Special Ghee" },
      { key: "site_tagline", value: "Authentic Baghabari Gawa Ghee Since 1992" },
      { key: "currency", value: "BDT" },
      { key: "currency_symbol", value: "৳" },
      { key: "delivery_dhaka", value: "80" },
      { key: "delivery_outside", value: "130" },
      { key: "free_delivery_threshold", value: "1000" },
      { key: "phone", value: "+8801XXXXXXXXX" },
      { key: "email", value: "info@baghabari.com" },
      { key: "address", value: "Baghabari Special Ghee Co., Dhaka, Bangladesh" },
    ]);
    console.log("Site settings created");
  }

  console.log("Database seeding completed!");
}

seed().catch(console.error);
