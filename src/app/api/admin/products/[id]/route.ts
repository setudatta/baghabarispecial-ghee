import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, productVariants } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { slugify } from "@/lib/utils";
import { getUserFromToken } from "@/lib/auth";

async function checkAdminAuth(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) return false;
  const user = await getUserFromToken(token);
  return user?.role === "admin";
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const productId = parseInt(id);

    const [product] = await db.select().from(products).where(eq(products.id, productId));
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const variants = await db.select().from(productVariants)
      .where(eq(productVariants.productId, productId));

    return NextResponse.json({ product, variants });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const productId = parseInt(id);
    const body = await request.json();

    const {
      name, description, shortDescription, sku, price, discountPrice,
      stock, categoryId, image, images, ingredients, storageInfo,
      weight, isFeatured, isBestSeller, isActive, seoTitle, seoDescription, variants
    } = body;

    const updateData: Record<string, unknown> = {};
    if (name) {
      updateData.name = name;
      updateData.slug = slugify(name);
    }
    if (description !== undefined) updateData.description = description;
    if (shortDescription !== undefined) updateData.shortDescription = shortDescription;
    if (sku !== undefined) updateData.sku = sku;
    if (price !== undefined) updateData.price = price.toString();
    if (discountPrice !== undefined) updateData.discountPrice = discountPrice?.toString() || null;
    if (stock !== undefined) updateData.stock = stock;
    if (categoryId !== undefined) updateData.categoryId = categoryId || null;
    if (image !== undefined) updateData.image = image;
    if (images !== undefined) updateData.images = images;
    if (ingredients !== undefined) updateData.ingredients = ingredients;
    if (storageInfo !== undefined) updateData.storageInfo = storageInfo;
    if (weight !== undefined) updateData.weight = weight;
    if (isFeatured !== undefined) updateData.isFeatured = isFeatured;
    if (isBestSeller !== undefined) updateData.isBestSeller = isBestSeller;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (seoTitle !== undefined) updateData.seoTitle = seoTitle;
    if (seoDescription !== undefined) updateData.seoDescription = seoDescription;
    updateData.updatedAt = new Date();

    const [updated] = await db.update(products).set(updateData)
      .where(eq(products.id, productId)).returning();

    if (variants) {
      await db.delete(productVariants).where(eq(productVariants.productId, productId));
      for (const variant of variants) {
        await db.insert(productVariants).values({
          productId,
          name: variant.name,
          sku: variant.sku,
          price: variant.price.toString(),
          discountPrice: variant.discountPrice?.toString(),
          stock: variant.stock || 0,
          weight: variant.weight,
        });
      }
    }

    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const productId = parseInt(id);

    await db.delete(productVariants).where(eq(productVariants.productId, productId));
    await db.delete(products).where(eq(products.id, productId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
