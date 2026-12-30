import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc, sql, and } from "drizzle-orm";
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
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    let result;

    if (search) {
      result = await db.select().from(orders)
        .where(sql`${orders.orderNumber} ILIKE ${`%${search}%`} OR ${orders.name} ILIKE ${`%${search}%`}`)
        .orderBy(desc(orders.createdAt))
        .limit(200);
    } else if (status && status !== "all") {
      result = await db.select().from(orders)
        .where(eq(orders.orderStatus, status))
        .orderBy(desc(orders.createdAt))
        .limit(200);
    } else {
      result = await db.select().from(orders)
        .orderBy(desc(orders.createdAt))
        .limit(200);
    }

    return NextResponse.json({ orders: result });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}
