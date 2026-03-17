import { getPricingTablesBySlug } from "content/pricing";
import {
  getAllSkusForProduct,
  getSkuForSizeAndColor,
} from "content/products/get-representative-sku";
import type { StaticCatalogProduct } from "content/products/types";
import {
  getAvailableSizesByColor,
  type StockBySku,
} from "lib/c2o/available-sizes";
import { getColorsWithMockups } from "lib/editor/get-colors-with-mockups";

export type { StockBySku };
import { getStockBySkus } from "lib/c2o/stock-db";
import ProductDetailContent from "./product-detail-content";
import ProductPricingTables from "./product-pricing-tables";

type ProductDetailTemplateProps = {
  product: StaticCatalogProduct;
};

function toStockBySku(
  dbStock: Record<string, { inStock: boolean; approxStockLevel: string | null }>
): StockBySku {
  const result: StockBySku = {};
  for (const [sku, info] of Object.entries(dbStock)) {
    const stockLevel = info.inStock
      ? Math.max(0, parseInt(info.approxStockLevel || "0", 10) || 0)
      : 0;
    result[sku] = { inStock: info.inStock, stockLevel };
  }
  return result;
}

/**
 * For each color index, check if at least one size has stock.
 * @param effectiveColors - When provided (e.g. from mockups), use instead of product.colors
 */
function getAvailableColorIndices(
  product: StaticCatalogProduct,
  stockBySku: StockBySku,
  effectiveColors?: import("content/products/types").ProductColor[]
): Set<number> {
  const available = new Set<number>();
  const colors = effectiveColors ?? product.colors;
  const sizes = product.sizes ?? [];

  if (!colors?.length) {
    return available;
  }

  for (let ci = 0; ci < colors.length; ci++) {
    const colorName = colors[ci]?.name;
    const hasStock = sizes.some((size) => {
      const sku = getSkuForSizeAndColor(product, size, ci, colorName);
      return stockBySku[sku]?.inStock ?? false;
    });
    if (hasStock) available.add(ci);
  }
  return available;
}

export default async function ProductDetailTemplate({
  product,
}: ProductDetailTemplateProps) {
  const pricingTables = getPricingTablesBySlug(product.slug);

  const { colors: filteredColors, colorIndexMap } = getColorsWithMockups(
    product.slug,
    product.colors ?? []
  );

  let stockBySku: StockBySku = {};
  let availableColorIndices: number[] = [];

  try {
    const skus = getAllSkusForProduct(product, filteredColors);
    const dbStock = await getStockBySkus(skus);
    stockBySku = toStockBySku(dbStock);
    availableColorIndices = [
      ...getAvailableColorIndices(product, stockBySku, filteredColors),
    ];
  } catch (e) {
    console.error("[ProductDetailTemplate] stock load error:", e);
  }

  const availableSizesByColor = getAvailableSizesByColor(
    product,
    stockBySku,
    filteredColors
  );
  const availableSizesByColorRecord: Record<string, string[]> = {};
  for (const [ci, sizes] of availableSizesByColor) {
    availableSizesByColorRecord[String(ci)] = [...sizes];
  }

  const availableColorIndicesFiltered =
    filteredColors.length > 0
      ? colorIndexMap
          .map((_origIdx, filteredIdx) =>
            availableColorIndices.includes(filteredIdx) ? filteredIdx : -1
          )
          .filter((i) => i >= 0)
      : [];

  const availableSizesByColorFiltered: Record<string, string[]> = {};
  for (let i = 0; i < colorIndexMap.length; i++) {
    availableSizesByColorFiltered[String(i)] =
      availableSizesByColorRecord[String(i)] ?? [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductDetailContent
          product={product}
          filteredColors={filteredColors}
          colorIndexMap={colorIndexMap}
          blankTiers={pricingTables?.blank ?? null}
          stockBySku={stockBySku}
          availableColorIndices={availableColorIndicesFiltered}
          availableSizesByColor={availableSizesByColorFiltered}
          pricingTables={pricingTables}
        />
      </div>

      {product.description ? (
        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white/60 p-6 pt-10 shadow-sm lg:p-8 lg:pt-12">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-amber-600 sm:text-2xl">
                Product details
              </h2>
              <p className="mt-1 text-sm text-neutral-500 sm:text-base">
                Everything you need to know about fit, fabric and care.
              </p>
            </div>
          </div>
          <div
            className="prose prose-sm max-w-none text-neutral-700 sm:prose-base prose-headings:text-neutral-900 prose-headings:font-semibold prose-h3:mt-6 prose-h3:text-lg prose-ul:list-disc prose-li:marker:text-neutral-400 prose-table:border prose-th:border prose-td:border prose-th:bg-neutral-100 prose-th:px-2 prose-th:py-1 prose-td:px-2 prose-td:py-1"
            dangerouslySetInnerHTML={{
              __html: (() => {
                let isFirst = true;
                let html = product.description
                  // Remove sizing guide video
                  .replace(
                    /<div[^>]*id="sizing_guide_video"[^>]*>[\s\S]*?<\/div>/gi,
                    ""
                  )
                  // Replace Fast Track with Delivery information as main heading
                  .replace(
                    /<h3>delivery Information<\/h3>\s*<p>Fast Track<\/p>/gi,
                    '<h3 class="!text-xl !font-bold mt-6 mb-4" style="color: #d97706">Delivery information</h3>'
                  )
                  .replace(
                    /<div class="fast-track-title">Fast Track<\/div>/gi,
                    '<h3 class="!text-xl !font-bold mt-6 mb-4" style="color: #d97706">Delivery information</h3>'
                  )
                  .replace(
                    /<p>Fast Track<\/p>/gi,
                    '<h3 class="!text-xl !font-bold mt-6 mb-4" style="color: #d97706">Delivery information</h3>'
                  )
                  .replace(
                    /(<table[^>]*wcm_sizing_table[^>]*>)/g,
                    (match) => {
                      const heading = isFirst ? (
                        (isFirst = false), '<h3 id="product-sizing" class="scroll-mt-40">Sizing</h3>'
                      ) : "<h3>Sizing</h3>";
                      return heading + match;
                    }
                  )
                  // Wash Care: add heading and replace Clothes2order with Workwear & Print
                  .replace(
                    /<p><b>How to care for your new Clothes2order item<\/b><\/p>/gi,
                    '<h3 class="mt-6" style="color: #d97706">Wash Care</h3><p>How to care for your new Workwear &amp; Print item</p>'
                  )
                  .replace(
                    /<h3>Wash Care<\/h3>\s*<p>How to care for your new Clothes2order item<\/p>/gi,
                    '<h3 class="mt-6" style="color: #d97706">Wash Care</h3><p>How to care for your new Workwear &amp; Print item</p>'
                  )
                  .replace(/Clothes2order/gi, "Workwear &amp; Print")
                  // Style existing Wash Care headings with amber
                  .replace(/<h3>Wash Care<\/h3>/gi, '<h3 style="color: #d97706">Wash Care</h3>');
                return html;
              })(),
            }}
          />
        </section>
      ) : null}
    </div>
  );
}
