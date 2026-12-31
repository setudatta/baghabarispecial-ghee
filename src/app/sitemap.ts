
import type { MetadataRoute } from "next";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

const BASE_URL = "https://anilghoshbaghabarighee.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/faq",
    "/shop",
    "/privacy",
    "/returns",
    "/shipping",
    "/terms",
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : 0.7,
  }));

  try {
    const activeProducts = await db
      .select({
        slug: products.slug,
        updatedAt: products.updatedAt,
      })
      .from(products)
      .where(eq(products.isActive, true));

    const productUrls: MetadataRoute.Sitemap = activeProducts.map(
      (product) => ({
        url: `${BASE_URL}/products/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: "weekly",
        priority: 0.8,
      })
    );

    return [...staticUrls, ...productUrls];
  } catch (error) {
    console.error("Sitemap product fetch error:", error);

    return staticUrls;
  }
}
