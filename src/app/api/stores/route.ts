import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const stores = await db.store.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
    });

    return NextResponse.json(stores);
  } catch (error) {
    console.error("Stores fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
