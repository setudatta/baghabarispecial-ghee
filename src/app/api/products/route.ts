import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, productVariants, categories } from "@/db/schema";
import { eq, like, sql, desc, asc, and } from "drizzle-orm";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const bestSeller = searchParams.get("bestSeller");
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const offset = (page - 1) * limit;

    let query = db.select().from(products).where(eq(products.isActive, true));
    
    if (search) {
      query = db.select().from(products).where(
        and(
          eq(products.isActive, true),
          sql`${products.name} ILIKE ${`%${search}%`}`
        )
      );
    }

    if (featured === "true") {
      query = db.select().from(products).where(
        and(eq(products.isActive, true), eq(products.isFeatured, true))
      );
    }

    if (bestSeller === "true") {
      query = db.select().from(products).where(
        and(eq(products.isActive, true), eq(products.isBestSeller, true))
      );
    }

    let result;
    switch (sort) {
      case "price-low":
        result = await db.select().from(products)
          .where(eq(products.isActive, true))
          .orderBy(asc(products.price))
          .limit(limit)
          .offset(offset);
        break;
      case "price-high":
        result = await db.select().from(products)
          .where(eq(products.isActive, true))
          .orderBy(desc(products.price))
          .limit(limit)
          .offset(offset);
        break;
      case "popular":
        result = await db.select().from(products)
          .where(eq(products.isActive, true))
          .orderBy(desc(products.rating))
          .limit(limit)
          .offset(offset);
        break;
      case "bestselling":
        result = await db.select().from(products)
          .where(eq(products.isActive, true))
          .orderBy(desc(products.reviewCount))
          .limit(limit)
          .offset(offset);
        break;
      default:
        result = await db.select().from(products)
          .where(eq(products.isActive, true))
          .orderBy(desc(products.createdAt))
          .limit(limit)
          .offset(offset);
    }

    return NextResponse.json({ products: result });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("CREATE PRODUCT BODY:", body);
    console.log("CREATE PRODUCT IMAGE:", body.image);

    const {
      name, description, shortDescription, sku, price, discountPrice,
      stock, categoryId, image, images, ingredients, storageInfo,
      weight, isFeatured, isBestSeller, seoTitle, seoDescription, variants
    } = body;

    if (!name || !price) {
      return NextResponse.json(
        { error: "Name and price are required" },
        { status: 400 }
      );
    }

    const slug = slugify(name);

    const [product] = await db
      .insert(products)
      .values({
        name,
        slug,
        description,
        shortDescription,
        sku,
        price: price.toString(),
        discountPrice: discountPrice?.toString(),
        stock,
        categoryId,
        image,
        images: images || [],
        ingredients,
        storageInfo,
        weight,
        isFeatured: isFeatured || false,
        isBestSeller: isBestSeller || false,
        seoTitle,
        seoDescription,
      })
      .returning();

    // Add variants if provided
    if (variants && variants.length > 0) {
      for (const variant of variants) {
        await db.insert(productVariants).values({
          productId: product.id,
          name: variant.name,
          sku: variant.sku,
          price: variant.price.toString(),
          discountPrice: variant.discountPrice?.toString(),
          stock: variant.stock || 0,
          weight: variant.weight,
        });
      }
    }

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
