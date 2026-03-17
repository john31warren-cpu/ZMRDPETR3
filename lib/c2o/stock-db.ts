import { getServerSupabase } from "lib/supabase/server";

export type StockInfo = {
  inStock: boolean;
  approxStockLevel: string | null;
};

/**
 * Get stock for given SKUs from c2o_sku_stock table.
 * Returns Record<SKU, { inStock, approxStockLevel }>.
 * Missing SKUs are omitted (caller can treat as out of stock).
 */
export async function getStockBySkus(
  skus: string[]
): Promise<Record<string, StockInfo>> {
  if (skus.length === 0) return {};

  const unique = [...new Set(skus)];
  const supabase = getServerSupabase();

  const { data, error } = await supabase
    .from("c2o_sku_stock")
    .select("sku, in_stock, approx_stock_level")
    .in("sku", unique);

  if (error) {
    console.error("[stock-db] getStockBySkus error:", error);
    return {};
  }

  const result: Record<string, StockInfo> = {};
  for (const row of data ?? []) {
    result[row.sku] = {
      inStock: row.in_stock ?? false,
      approxStockLevel: row.approx_stock_level ?? null,
    };
  }
  return result;
}
