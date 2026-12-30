import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { generateOrderNumber } from "@/lib/utils";
import { getUserFromToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const orderNumber = searchParams.get("orderNumber");
    const userId = searchParams.get("userId");
    const all = searchParams.get("all");

    /*
     * =====================================================
     * GET SINGLE ORDER BY ORDER NUMBER
     * =====================================================
     *
     * Customer must be logged in.
     * Customer can only see their own order.
     */

    if (orderNumber) {
      const token = request.cookies.get("token")?.value;

      if (!token) {
        return NextResponse.json(
          { error: "Unauthorized" },
          { status: 401 }
        );
      }

      const user = await getUserFromToken(token);

      if (!user) {
        return NextResponse.json(
          { error: "Unauthorized" },
          { status: 401 }
        );
      }

      const [order] = await db
        .select()
        .from(orders)
        .where(
          and(
            eq(orders.orderNumber, orderNumber),
            eq(orders.userId, user.id)
          )
        );

      if (!order) {
        return NextResponse.json(
          { error: "Order not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({ order });
    }

    /*
     * =====================================================
     * GET ORDERS BY USER ID
     * =====================================================
     */

    if (userId) {
      const result = await db
        .select()
        .from(orders)
        .where(eq(orders.userId, parseInt(userId)))
        .orderBy(desc(orders.createdAt));

      return NextResponse.json({ orders: result });
    }

    /*
     * =====================================================
     * GET ALL ORDERS
     * =====================================================
     *
     * Used by admin.
     */

    if (all) {
      const result = await db
        .select()
        .from(orders)
        .orderBy(desc(orders.createdAt))
        .limit(100);

      return NextResponse.json({ orders: result });
    }

    /*
     * =====================================================
     * GET AUTHENTICATED USER'S ORDERS
     * =====================================================
     */

    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await getUserFromToken(token);

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const result = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, user.id))
      .orderBy(desc(orders.createdAt));

    return NextResponse.json({ orders: result });
  } catch (error) {
    console.error("Error fetching orders:", error);

    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      userId,
      name,
      phone,
      email,
      division,
      district,
      upazila,
      postalCode,
      fullAddress,
      deliveryNote,
      subtotal,
      deliveryCharge,
      discount,
      total,
      items,
      paymentMethod,
    } = body;

    if (
      !name ||
      !phone ||
      !division ||
      !district ||
      !upazila ||
      !fullAddress ||
      !items
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const orderNumber = generateOrderNumber();

    const [order] = await db
      .insert(orders)
      .values({
        orderNumber,
        userId: userId || null,
        name,
        phone,
        email,
        division,
        district,
        upazila,
        postalCode,
        fullAddress,
        deliveryNote,
        subtotal: subtotal.toString(),
        deliveryCharge: (deliveryCharge || 0).toString(),
        discount: (discount || 0).toString(),
        total: total.toString(),
        paymentMethod: paymentMethod || "cod",
        paymentStatus: "pending",
        orderStatus: "pending",
        items,
      })
      .returning();

    return NextResponse.json(
      { order },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating order:", error);

    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
