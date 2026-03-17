"use client";

import { getSkuForSizeAndColor } from "content/products/get-representative-sku";
import type {
  ProductColor,
  ProductVariant,
  StaticCatalogProduct,
} from "content/products/types";
import { sortSizesForFilter } from "lib/size-sort";
import { useCallback, useMemo, useState } from "react";
import type { StockBySku } from "./product-detail-template";

type ProductOptionsProps = {
  product: StaticCatalogProduct;
  colors?: ProductColor[];
  /** Map filteredIndex → originalIndex. When set, SKU/stock lookup uses originalIndex. */
  colorIndexMap?: number[];
  sizes: string[];
  variants?: ProductVariant[];
  /** Controlled: when provided, parent controls state for Add to cart. null = no selection. */
  selectedColorIndex?: number | null;
  quantities?: Record<string, number>;
  onColorChange?: (index: number) => void;
  onQuantityChange?: (size: string, delta: number) => void;
  onQuantityInput?: (size: string, value: number) => void;
  stockBySku?: StockBySku;
  /** Color indices with stock. When non-empty, unavailable colors are greyed out. Indices into colors. */
  availableColorIndices?: number[];
  /** Sizes available per color (from C2O). Key = colorIndex as string (into colors). When set, only these sizes are shown. */
  availableSizesByColor?: Record<string, string[]>;
};

function getStockLabel(
  inStock: boolean,
  stockLevel: number
): string | null {
  if (!inStock) return "Out of stock";
  if (stockLevel < 10) return `Only ${stockLevel} left`;
  if (stockLevel === 0) return "In stock";
  return `${stockLevel} in stock`;
}

/** Max quantity when stockLevel is 0 but inStock (C2O reports "In stock" without number). */
const FALLBACK_MAX_STOCK = 999;

export default function ProductOptions({
  product,
  colors,
  colorIndexMap = [],
  sizes,
  variants,
  selectedColorIndex: controlledColorIndex,
  quantities: controlledQuantities,
  onColorChange,
  onQuantityChange,
  onQuantityInput,
  stockBySku = {},
  availableColorIndices = [],
  availableSizesByColor = {},
}: ProductOptionsProps) {
  const [internalColorIndex, setInternalColorIndex] = useState<number | null>(null);
  const [internalQuantities, setInternalQuantities] = useState<
    Record<string, number>
  >(() => Object.fromEntries(sizes.map((s) => [s, 0])));

  const displaySizes = useMemo(() => {
    const hasDynamicSizes =
      Object.keys(availableSizesByColor).length > 0 && (colors?.length ?? 0) > 0;
    if (!hasDynamicSizes) return sortSizesForFilter(sizes);
    const selected = controlledColorIndex ?? internalColorIndex;
    if (selected !== null && selected !== undefined) {
      const arr = availableSizesByColor[String(selected)] ?? sizes;
      return sortSizesForFilter(arr);
    }
    const union = new Set<string>();
    for (const arr of Object.values(availableSizesByColor)) {
      for (const s of arr) union.add(s);
    }
    return sortSizesForFilter(union.size > 0 ? [...union] : sizes);
  }, [
    sizes,
    availableSizesByColor,
    colors?.length,
    controlledColorIndex,
    internalColorIndex,
  ]);

  const isControlled =
    controlledColorIndex !== undefined && controlledQuantities !== undefined;
  const selectedColorIndex: number | null = isControlled
    ? (controlledColorIndex ?? null)
    : internalColorIndex;
  const quantities = isControlled ? controlledQuantities : internalQuantities;

  const hasStockData = Object.keys(stockBySku).length > 0;

  const effectiveColorIndex =
    colors?.length && selectedColorIndex != null
      ? colorIndexMap[selectedColorIndex] ?? selectedColorIndex
      : 0;

  const getStockForSize = useCallback(
    (size: string) => {
      if (!hasStockData) return { inStock: true, stockLevel: FALLBACK_MAX_STOCK };
      const colorIndex = colors?.length ? effectiveColorIndex : 0;
      const colorName = colors?.[selectedColorIndex ?? 0]?.name ?? product.colors?.[colorIndex]?.name;
      const sku = getSkuForSizeAndColor(
        product,
        size,
        colorIndex,
        colorName
      );
      const stock = sku ? stockBySku[sku] : null;
      return {
        inStock: stock?.inStock ?? true,
        stockLevel: stock?.stockLevel ?? 0,
      };
    },
    [hasStockData, product, colors, selectedColorIndex, effectiveColorIndex, stockBySku]
  );

  const changeQuantity = useCallback(
    (size: string, delta: number) => {
      const stock = getStockForSize(size);
      const maxQty = stock.inStock
        ? (stock.stockLevel > 0 ? stock.stockLevel : FALLBACK_MAX_STOCK)
        : 0;
      const current = quantities[size] ?? 0;
      const newValue =
        delta < 0
          ? Math.max(0, current + delta)
          : Math.min(current + delta, maxQty);

      if (onQuantityInput) {
        onQuantityInput(size, newValue);
        return;
      }
      if (onQuantityChange && newValue !== current) {
        onQuantityChange(size, newValue - current);
        return;
      }
      setInternalQuantities((prev) => ({ ...prev, [size]: newValue }));
    },
    [
      getStockForSize,
      quantities,
      onQuantityChange,
      onQuantityInput,
    ]
  );

  const setQuantity = useCallback(
    (size: string, value: number) => {
      const stock = getStockForSize(size);
      let clamped: number;
      if (!stock.inStock) {
        clamped = 0;
      } else {
        const maxQty =
          stock.stockLevel > 0 ? stock.stockLevel : FALLBACK_MAX_STOCK;
        clamped = Math.max(
          0,
          Math.min(Math.floor(value) || 0, maxQty)
        );
      }
      if (onQuantityInput) {
        onQuantityInput(size, clamped);
        return;
      }
      setInternalQuantities((prev) => ({ ...prev, [size]: clamped }));
    },
    [getStockForSize, onQuantityInput]
  );

  return (
    <div className="flex flex-col gap-6">
      {colors != null && colors.length > 0 ? (
        <div>
          <p className="mb-2 text-sm font-medium text-neutral-700">
            Colour
          </p>
          <p className="mb-2 text-xs text-neutral-500">
            {selectedColorIndex === null
              ? "Select a colour"
              : (colors[selectedColorIndex]?.name ?? null)}
          </p>
          <div className="flex flex-wrap gap-2">
            {colors.map((c, i) => {
              const hasStockFilter =
                availableColorIndices.length > 0;
              const isAvailable =
                !hasStockFilter || availableColorIndices.includes(i);
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    if (!isAvailable) return;
                    onColorChange ? onColorChange(i) : setInternalColorIndex(i);
                  }}
                  disabled={!isAvailable}
                  className={`h-8 w-8 rounded-full border-2 transition-colors ${
                    !isAvailable
                      ? "cursor-not-allowed opacity-40 grayscale"
                      : selectedColorIndex === i
                        ? "border-neutral-900"
                        : "border-neutral-300"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={isAvailable ? c.name : `${c.name} (out of stock)`}
                  aria-label={isAvailable ? c.name : `${c.name} (out of stock)`}
                  aria-pressed={selectedColorIndex === i}
                  aria-disabled={!isAvailable}
                />
              );
            })}
          </div>
        </div>
      ) : null}

      {displaySizes.length > 0 ? (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-medium text-neutral-700">
              Select size
            </p>
            <a
              href="#product-sizing"
              className="text-sm text-neutral-500 underline underline-offset-2 hover:text-neutral-700"
            >
              Size guide
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
          {displaySizes.map((size) => {
            const qty = quantities[size] ?? 0;
            const hasStockData = Object.keys(stockBySku).length > 0;
            const colorIndex =
              colors?.length && selectedColorIndex != null
                ? (colorIndexMap[selectedColorIndex] ?? selectedColorIndex)
                : 0;
            const colorName = colors?.[selectedColorIndex ?? 0]?.name ?? product.colors?.[colorIndex]?.name;
            const sku =
              hasStockData && (colors?.length ? selectedColorIndex !== null : true)
                ? getSkuForSizeAndColor(
                    product,
                    size,
                    colorIndex,
                    colorName
                  )
                : null;
            const stock = sku ? stockBySku[sku] : null;
            const inStock = stock?.inStock ?? true;
            const stockLevel = stock?.stockLevel ?? 0;
            const maxQty = hasStockData
              ? inStock
                ? (stockLevel > 0 ? stockLevel : FALLBACK_MAX_STOCK)
                : 0
              : undefined;
            const colourSelected = colors?.length
              ? selectedColorIndex !== null
              : true;
            const stockLabel =
              hasStockData && sku && colourSelected
                ? getStockLabel(inStock, stockLevel)
                : null;
            const canIncrease =
              inStock && (maxQty === undefined || qty < maxQty);

            return (
              <div
                key={size}
                className="flex flex-col gap-1 rounded border border-neutral-200 bg-white p-2"
              >
                <span className="text-sm font-medium text-neutral-900">
                  {size}
                </span>
                {stockLabel ? (
                  <span
                    className={`text-xs ${
                      !inStock
                        ? "text-red-600"
                        : stockLevel < 10
                          ? "text-amber-600"
                          : "text-neutral-500"
                    }`}
                  >
                    {stockLabel}
                  </span>
                ) : null}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => changeQuantity(size, -1)}
                    disabled={qty <= 0}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-300 bg-neutral-50 text-neutral-700 disabled:opacity-50"
                    aria-label={`Decrease quantity for ${size}`}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={0}
                    max={maxQty}
                    value={qty}
                    onChange={(e) =>
                      setQuantity(size, Number(e.target.value))
                    }
                    readOnly={hasStockData && !inStock}
                    disabled={hasStockData && !inStock}
                    className="h-8 w-12 rounded border border-neutral-300 bg-white text-center text-sm disabled:cursor-not-allowed disabled:bg-neutral-100"
                    aria-label={`Quantity for ${size}`}
                  />
                  <button
                    type="button"
                    onClick={() => changeQuantity(size, 1)}
                    disabled={!canIncrease}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-300 bg-neutral-50 text-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label={`Increase quantity for ${size}`}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
