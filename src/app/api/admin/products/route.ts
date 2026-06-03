import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

async function authenticate(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.split(" ")[1];
  return verifyToken(token);
}

export async function POST(request: NextRequest) {
  try {
    const payload = await authenticate(request);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      slug,
      description,
      price,
      originalPrice,
      category,
      images,
      videoUrl,
      features,
      specs,
      technology,
      capacity,
      warranty,
      tdsRange,
      order,
      active,
    } = body;

    if (!name || !slug || !price) {
      return NextResponse.json(
        { error: "Name, slug, and price are required" },
        { status: 400 }
      );
    }

    const product = await db.product.create({
      data: {
        name,
        slug,
        description: description || "",
        price,
        originalPrice: originalPrice || "",
        category: category || "ro-systems",
        images: JSON.stringify(images || []),
        videoUrl: videoUrl || "",
        features: JSON.stringify(features || []),
        specs: JSON.stringify(specs || {}),
        technology: technology || "",
        capacity: capacity || "",
        warranty: warranty || "1 Year",
        tdsRange: tdsRange || "",
        order: order || 0,
        active: active !== undefined ? active : true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: unknown) {
    console.error("Product create error:", error);
    if (error && typeof error === "object" && "code" in error && (error as { code: string }).code === "P2002") {
      return NextResponse.json(
        { error: "Product with this slug already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const payload = await authenticate(request);
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const products = await db.product.findMany({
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
