import { NextResponse } from "next/server";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const result = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "site_logo"))
      .limit(1);

    return NextResponse.json({
      logo: result[0]?.value || "",
    });
  } catch (error) {
    console.error("Get logo error:", error);

    return NextResponse.json(
      { error: "Failed to get logo" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { logo } = body;

    if (!logo || typeof logo !== "string") {
      return NextResponse.json(
        { error: "Logo URL is required" },
        { status: 400 }
      );
    }

    const existing = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "site_logo"))
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(siteSettings)
        .set({
          value: logo,
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.key, "site_logo"));
    } else {
      await db.insert(siteSettings).values({
        key: "site_logo",
        value: logo,
      });
    }

    return NextResponse.json({
      success: true,
      logo,
    });
  } catch (error) {
    console.error("Save logo error:", error);

    return NextResponse.json(
      { error: "Failed to save logo" },
      { status: 500 }
    );
  }
}
