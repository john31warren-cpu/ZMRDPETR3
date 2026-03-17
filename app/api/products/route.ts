import { getPriceBySku } from "lib/c2o/pricing";
import {
  getProductBySku,
  getProductsByCategory,
} from "lib/c2o/products";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const sku = req.nextUrl.searchParams.get("sku");
  const category = req.nextUrl.searchParams.get("category");

  if (category != null && category !== "") {
    const categoryId = parseInt(category, 10);
    if (Number.isNaN(categoryId)) {
      return NextResponse.json(
        { error: "category must be a number" },
        { status: 400 }
      );
    }
    try {
      const list = await getProductsByCategory(categoryId);
      const products = await Promise.all(
        list.map(async (p) => {
          const price = await getPriceBySku(p.defaultSku);
          return { ...p, price };
        })
      );
      return NextResponse.json({ products });
    } catch (e) {
      console.error("[GET /api/products] category error:", e);
      return NextResponse.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }
  }

  if (!sku?.trim()) {
    return NextResponse.json(
      { error: "sku or category query is required" },
      { status: 400 }
    );
  }
  try {
    const product = await getProductBySku(sku.trim());
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }
    const allowedCustomisations =
      product.allowedCustomisations?.trim() === ""
        ? []
        : product.allowedCustomisations
            .split(";")
            .map((s) => s.trim())
            .filter(Boolean);
    return NextResponse.json({
      ...product,
      allowedCustomisations,
    });
  } catch (e) {
    console.error("[GET /api/products] error:", e);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
