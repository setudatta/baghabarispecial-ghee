import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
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

    let result;

    if (search) {
      result = await db.select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        role: users.role,
        isActive: users.isActive,
        createdAt: users.createdAt,
      }).from(users)
        .where(sql`${users.name} ILIKE ${`%${search}%`} OR ${users.email} ILIKE ${`%${search}%`}`)
        .orderBy(sql`${users.createdAt} DESC`)
        .limit(100);
    } else {
      result = await db.select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        role: users.role,
        isActive: users.isActive,
        createdAt: users.createdAt,
      }).from(users)
        .where(eq(users.role, "customer"))
        .orderBy(sql`${users.createdAt} DESC`)
        .limit(100);
    }

    return NextResponse.json({ customers: result });
  } catch (error) {
    console.error("Error fetching customers:", error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}
