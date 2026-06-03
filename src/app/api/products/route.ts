import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const all = searchParams.get("all");

    const where: Record<string, unknown> = {};
    if (!all) where.active = true;
    if (category && category !== "all") where.category = category;

    const products = await db.product.findMany({
      where,
      orderBy: { order: "asc" },
    });

    return NextResponse.json(
      products.map((p) => ({
        ...p,
        images: JSON.parse(p.images),
        features: JSON.parse(p.features),
        specs: JSON.parse(p.specs),
      }))
    );
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
