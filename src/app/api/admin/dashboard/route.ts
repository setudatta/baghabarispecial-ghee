import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders, users, products } from "@/db/schema";
import { sql, eq } from "drizzle-orm";

export async function GET() {
  try {
    // Total sales
    const totalSalesResult = await db
      .select({ total: sql<string>`COALESCE(SUM(${orders.total}::numeric), 0)` })
      .from(orders)
      .where(eq(orders.paymentStatus, "paid"));

    // Today's sales
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todaySalesResult = await db
      .select({ total: sql<string>`COALESCE(SUM(${orders.total}::numeric), 0)` })
      .from(orders)
      .where(sql`${orders.createdAt} >= ${today}`);

    // Order counts by status
    const pendingOrders = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(orders)
      .where(eq(orders.orderStatus, "pending"));

    const processingOrders = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(orders)
      .where(eq(orders.orderStatus, "processing"));

    const deliveredOrders = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(orders)
      .where(eq(orders.orderStatus, "delivered"));

    const totalOrders = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(orders);

    // Total customers
    const totalCustomers = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(users)
      .where(eq(users.role, "customer"));

    // Total products
    const totalProducts = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(products);

    // Low stock products
    const lowStockProducts = await db
      .select({ count: sql<number>`COUNT(*)::int` })
      .from(products)
      .where(sql`${products.stock} < 10 AND ${products.isActive} = true`);

    return NextResponse.json({
      stats: {
        totalSales: parseFloat(totalSalesResult[0]?.total || "0"),
        todaySales: parseFloat(todaySalesResult[0]?.total || "0"),
        pendingOrders: pendingOrders[0]?.count || 0,
        processingOrders: processingOrders[0]?.count || 0,
        deliveredOrders: deliveredOrders[0]?.count || 0,
        totalOrders: totalOrders[0]?.count || 0,
        totalCustomers: totalCustomers[0]?.count || 0,
        totalProducts: totalProducts[0]?.count || 0,
        lowStockProducts: lowStockProducts[0]?.count || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
}
