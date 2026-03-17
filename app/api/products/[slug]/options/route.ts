import { getProductBySlug } from "content/products/get-product-by-slug";
import { getAllSkusForProduct } from "content/products/get-representative-sku";
import type { ProductColor } from "content/products/types";
import {
  getAvailableSizesByColor,
  type StockBySku,
} from "lib/c2o/available-sizes";
import { getStockBySkus } from "lib/c2o/stock-db";
import { NextRequest, NextResponse } from "next/server";

function toStockBySku(
  dbStock: Record<string, { inStock: boolean; approxStockLevel: string | null }>
): StockBySku {
  const result: StockBySku = {};
  for (const [sku, info] of Object.entries(dbStock)) {
    const stockLevel = info.inStock
      ? Math.max(0, Number.parseInt(info.approxStockLevel || "0", 10) || 0)
      : 0;
    result[sku] = { inStock: info.inStock, stockLevel };
  }
  return result;
}

/**
 * GET /api/products/[slug]/options
 * Returns colors, availableSizesByColor, and stockBySku for a product.
 * Used by basket to show only sizes available for each line's color.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  const { slug } = await params;
  if (!slug?.trim()) {
    return NextResponse.json(
      { error: "Slug is required" },
      { status: 400 }
    );
  }

  const product = getProductBySlug(slug.trim());
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const productColors = product.colors ?? [];

  let stockBySku: StockBySku = {};
  try {
    const skus = getAllSkusForProduct(product, productColors);
    const dbStock = await getStockBySkus(skus);
    stockBySku = toStockBySku(dbStock);
  } catch (e) {
    console.error("[products/options] stock load error:", e);
  }

  const availableSizesByColor = getAvailableSizesByColor(
    product,
    stockBySku,
    productColors
  );

  const availableSizesByColorRecord: Record<string, string[]> = {};
  for (const [ci, sizes] of availableSizesByColor) {
    availableSizesByColorRecord[String(ci)] = [...sizes];
  }

  return NextResponse.json({
    colors: productColors as ProductColor[],
    availableSizesByColor: availableSizesByColorRecord,
    stockBySku,
  });
}
