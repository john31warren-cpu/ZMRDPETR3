"use client";

import { useCartOpen } from "components/cart/cart-open-context";
import { useWorkwearCart } from "components/cart/workwear-cart-context";
import type { PricingTier } from "content/pricing/types";
import {
  getRepresentativeSku,
  getSkuForSizeAndColor,
} from "content/products/get-representative-sku";
import type { StaticCatalogProduct } from "content/products/types";
import { useCallback } from "react";
import type { StockBySku } from "./product-detail-template";
import ProductOptions from "./product-options";

type ProductDetailFormProps = {
  product: StaticCatalogProduct;
  /** Colors to display (filtered when mockup filter applied). */
  colors: import("content/products/types").ProductColor[];
  /** Map filteredIndex → originalIndex. When provided, cart/SKU use originalIndex. */
  colorIndexMap?: number[];
  selectedColorIndex: number | null;
  onColorChange: (index: number) => void;
  quantities: Record<string, number>;
  onQuantityChange: (size: string, delta: number) => void;
  onQuantityInput: (size: string, value: number) => void;
  blankTiers: PricingTier[] | null;
  stockBySku?: StockBySku;
  /** Color indices with stock. Empty = no filter. Indices into colors. */
  availableColorIndices?: number[];
  /** Sizes available per color (from C2O). Key = colorIndex as string (into colors). */
  availableSizesByColor?: Record<string, string[]>;
  totalPriceEx?: string;
  totalPriceInc?: string;
};

export default function ProductDetailForm({
  product,
  colors,
  colorIndexMap = [],
  selectedColorIndex,
  onColorChange,
  quantities,
  onQuantityChange,
  onQuantityInput,
  blankTiers,
  stockBySku = {},
  availableColorIndices = [],
  availableSizesByColor = {},
  totalPriceEx,
  totalPriceInc,
}: ProductDetailFormProps) {
  const { addLine } = useWorkwearCart();
  const { openCart } = useCartOpen();
  const allSizes = product.sizes ?? [];
  const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);
  const hasColors = colors.length > 0;
  const colourSelected = !hasColors || selectedColorIndex !== null;
  const originalColorIndex =
    selectedColorIndex !== null && colorIndexMap[selectedColorIndex] !== undefined
      ? colorIndexMap[selectedColorIndex]
      : selectedColorIndex;
  const canAddToCart = totalQty > 0 && colourSelected;

  const handleAddToCart = useCallback(() => {
    if (totalQty <= 0 || !canAddToCart) return;
    const colorIndex = hasColors ? originalColorIndex! : 0;
    const colorName =
      (hasColors && selectedColorIndex != null
        ? colors[selectedColorIndex]?.name
        : null) ?? product.colors?.[colorIndex]?.name ?? "—";
    const validSizes =
      availableSizesByColor[String(selectedColorIndex ?? 0)] ?? allSizes;
    const filteredQuantities: Record<string, number> = {};
    const hasStockData = Object.keys(stockBySku).length > 0;
    const FALLBACK_MAX = 999;

    for (const size of validSizes) {
      let q = quantities[size];
      if (q == null || q <= 0) continue;

      if (hasStockData) {
        const sku = getSkuForSizeAndColor(
          product,
          size,
          colorIndex,
          colorName
        );
        const stock = sku ? stockBySku[sku] : null;
        const inStock = stock?.inStock ?? true;
        const stockLevel = stock?.stockLevel ?? 0;
        const maxQty = inStock
          ? (stockLevel > 0 ? stockLevel : FALLBACK_MAX)
          : 0;
        if (!inStock || q > maxQty) continue;
        q = Math.min(q, maxQty);
      }
      filteredQuantities[size] = q;
    }

    if (Object.keys(filteredQuantities).length === 0) return;

    const representativeSku = getRepresentativeSku(
      product,
      colorIndex,
      filteredQuantities,
      colorName,
    );
    const image =
      (hasColors && selectedColorIndex != null
        ? colors[selectedColorIndex]?.image
        : null) ?? product.colors?.[colorIndex]?.image ?? product.image;

    const firstTier = blankTiers?.[0];
    const unitPrice =
      firstTier?.price != null ? firstTier.price : product.price;

    addLine({
      productSlug: product.slug,
      productName: product.name,
      colorName,
      colorIndex,
      sizeBreakdown: filteredQuantities,
      unitPrice,
      currency: product.currency,
      representativeSku,
      image,
    });
    openCart();
  }, [
    product,
    selectedColorIndex,
    originalColorIndex,
    colors,
    quantities,
    totalQty,
    canAddToCart,
    hasColors,
    blankTiers,
    stockBySku,
    availableSizesByColor,
    allSizes,
    addLine,
    openCart,
  ]);

  return (
    <>
      <ProductOptions
        product={product}
        colors={colors}
        colorIndexMap={colorIndexMap}
        sizes={allSizes}
        variants={product.variants}
        selectedColorIndex={selectedColorIndex}
        quantities={quantities}
        onColorChange={onColorChange}
        onQuantityChange={onQuantityChange}
        onQuantityInput={onQuantityInput}
        stockBySku={stockBySku}
        availableColorIndices={availableColorIndices}
        availableSizesByColor={availableSizesByColor}
      />
      <div className="mt-6 flex flex-wrap items-center gap-6">
        {totalPriceEx != null && totalPriceInc != null ? (
          <div className="flex flex-col gap-0.5">
            <span className="text-sm text-neutral-500">{totalQty} pcs</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-neutral-900">
                {totalPriceEx}
              </span>
              <span className="text-sm font-normal text-neutral-500">EX VAT</span>
            </div>
            <span className="text-sm text-neutral-500">
              {totalPriceInc} INC VAT
            </span>
          </div>
        ) : null}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canAddToCart}
          className="shrink-0 rounded-lg bg-green-500 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-green-500"
        >
          {!colourSelected
            ? "Select a colour"
            : totalQty <= 0
              ? "Select at least one size"
              : "Add & customize"}
        </button>
      </div>
    </>
  );
}
