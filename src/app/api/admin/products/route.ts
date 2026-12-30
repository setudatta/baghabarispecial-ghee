import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, productVariants } from "@/db/schema";
import { eq, sql, and } from "drizzle-orm";
import { slugify } from "@/lib/utils";
import { getUserFromToken } from "@/lib/auth";

async function checkAdminAuth(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) return false;
  const user = await getUserFromToken(token);
  return user?.role === "admin";
}

export async function GET(request: NextRequest) {
  try {
    if (!(await checkAdminAuth(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = (page - 1) * limit;

    let result;
    if (search) {
      result = await db.select().from(products)
        .where(sql`${products.name} ILIKE ${`%${search}%`}`)
        .orderBy(sql`${products.createdAt} DESC`)
        .limit(limit)
        .offset(offset);
    } else {
      result = await db.select().from(products)
        .orderBy(sql`${products.createdAt} DESC`)
        .limit(limit)
        .offset(offset);
    }

    return NextResponse.json({ products: result });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await checkAdminAuth(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      name, description, shortDescription, sku, price, discountPrice,
      stock, categoryId, image, images, ingredients, storageInfo,
      weight, isFeatured, isBestSeller, seoTitle, seoDescription, variants
    } = body;

    if (!name || !price) {
      return NextResponse.json({ error: "Name and price are required" }, { status: 400 });
    }

    const slug = slugify(name);

    const [product] = await db.insert(products).values({
      name,
      slug,
      description,
      shortDescription,
      sku,
      price: price.toString(),
      discountPrice: discountPrice?.toString(),
      stock: stock || 0,
      categoryId: categoryId || null,
      image,
      images: images || [],
      ingredients,
      storageInfo,
      weight,
      isFeatured: isFeatured || false,
      isBestSeller: isBestSeller || false,
      seoTitle,
      seoDescription,
    }).returning();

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
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
