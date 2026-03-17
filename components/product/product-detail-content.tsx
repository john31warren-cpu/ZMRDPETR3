"use client";

import type {
  ProductPricingTables as ProductPricingTablesType,
  PricingTier,
} from "content/pricing/types";
import type { StaticCatalogProduct } from "content/products/types";
import { exToIncVat } from "lib/pricing/vat";
import { useCallback, useMemo, useState } from "react";
import ProductDetailForm from "./product-detail-form";
import type { StockBySku } from "./product-detail-template";
import ProductImageGallery from "./product-image-gallery";
import ProductPricingTables from "./product-pricing-tables";

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

type ProductDetailContentProps = {
  product: StaticCatalogProduct;
  /** When set, only these colors are shown (filtered by mockup existence). */
  filteredColors?: import("content/products/types").ProductColor[];
  /** Map filteredIndex → originalIndex. Used for SKU/cart when filteredColors is set. */
  colorIndexMap?: number[];
  blankTiers: PricingTier[] | null;
  stockBySku?: StockBySku;
  /** Color indices that have at least one size in stock. Empty = show all. Indices are into filteredColors when set. */
  availableColorIndices?: number[];
  /** Sizes available per color (from C2O). Key = colorIndex as string (filtered index when filteredColors set). */
  availableSizesByColor?: Record<string, string[]>;
  pricingTables?: ProductPricingTablesType | null;
};

export default function ProductDetailContent({
  product,
  filteredColors,
  colorIndexMap = [],
  blankTiers,
  stockBySku = {},
  availableColorIndices = [],
  availableSizesByColor = {},
  pricingTables,
}: ProductDetailContentProps) {
  const displayColors = filteredColors ?? product.colors ?? [];
  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(
    null,
  );
  const allSizes = product.sizes ?? [];
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(allSizes.map((s) => [s, 0])),
  );

  const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleQuantityChange = useCallback((size: string, delta: number) => {
    setQuantities((prev) => {
      const next = prev[size] ?? 0;
      const value = Math.max(0, next + delta);
      return { ...prev, [size]: value };
    });
  }, []);

  const handleQuantityInput = useCallback((size: string, value: number) => {
    setQuantities((prev) => ({
      ...prev,
      [size]: Math.max(0, Math.floor(value) || 0),
    }));
  }, []);

  const unitPrice = useMemo(() => {
    if (!blankTiers || blankTiers.length === 0) return product.price;
    const firstTier = blankTiers[0];
    return firstTier?.price ?? product.price;
  }, [blankTiers, product.price]);

  const priceDisplay = useMemo(() => {
    if (totalQty <= 0) return formatPrice(unitPrice, product.currency);
    return formatPrice(unitPrice * totalQty, product.currency);
  }, [unitPrice, totalQty, product.currency]);

  const images = product.images?.length ? product.images : [product.image];
  const mainImageUrl =
    selectedColorIndex !== null && displayColors[selectedColorIndex]?.image
      ? displayColors[selectedColorIndex].image
      : null;

  return (
    <>
      <div className="min-w-0">
        <ProductImageGallery
          images={images}
          alt={product.name}
          mainImageUrl={mainImageUrl}
          onGalleryImageClick={() => setSelectedColorIndex(null)}
        />
      </div>
      <div className="min-w-0">
        <div className="sticky top-4 flex flex-col gap-4">
          {product.tag ? (
            <span className="text-sm font-medium text-red-600">
              {product.tag}
            </span>
          ) : null}
          <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">
            {product.name}
          </h1>
          {product.category ? (
            <p className="text-sm text-neutral-500">{product.category}</p>
          ) : null}
          {pricingTables ? (
            <ProductPricingTables
              tables={pricingTables}
              currency={product.currency}
              formatPrice={formatPrice}
              inline
            />
          ) : (
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-neutral-500">{totalQty} pcs</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-neutral-900">
                  {priceDisplay}
                </span>
                <span className="text-sm font-normal text-neutral-500">EX VAT</span>
              </div>
              <span className="text-sm text-neutral-500">
                {formatPrice(
                  exToIncVat(
                    totalQty <= 0 ? unitPrice : unitPrice * totalQty
                  ),
                  product.currency
                )}{" "}
                INC VAT
              </span>
            </div>
          )}
          <ProductDetailForm
            product={product}
            colors={displayColors}
            colorIndexMap={colorIndexMap}
            selectedColorIndex={selectedColorIndex}
            onColorChange={setSelectedColorIndex}
            quantities={quantities}
            onQuantityChange={handleQuantityChange}
            onQuantityInput={handleQuantityInput}
            blankTiers={blankTiers}
            stockBySku={stockBySku}
            availableColorIndices={availableColorIndices}
            availableSizesByColor={availableSizesByColor}
            totalPriceEx={priceDisplay}
            totalPriceInc={formatPrice(
              exToIncVat(totalQty <= 0 ? unitPrice : unitPrice * totalQty),
              product.currency
            )}
          />
        </div>
      </div>
    </>
  );
}
