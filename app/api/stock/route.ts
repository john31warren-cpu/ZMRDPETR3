import { getStockBySkus } from "lib/c2o/stock-db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const skus = body?.skus;
    if (!Array.isArray(skus) || skus.length === 0) {
      return NextResponse.json(
        { error: "body must contain skus: string[]" },
        { status: 400 }
      );
    }
    const dbStock = await getStockBySkus(skus);
    const stock: Record<string, { inStock: boolean; stockLevel: number }> = {};
    for (const [sku, info] of Object.entries(dbStock)) {
      stock[sku] = {
        inStock: info.inStock,
        stockLevel: info.inStock
          ? Math.max(0, parseInt(info.approxStockLevel || "0", 10) || 0)
          : 0,
      };
    }
    return NextResponse.json({ stock });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
