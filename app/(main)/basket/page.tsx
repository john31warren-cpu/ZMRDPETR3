"use client";

import {
  TrashIcon,
  PlusIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  useWorkwearCart,
  type WorkwearCartLine,
} from "components/cart/workwear-cart-context";
import { getProductBySlug } from "content/products/get-product-by-slug";
import { getSkuForSizeAndColor } from "content/products/get-representative-sku";
import { getSlotStates } from "lib/editor/build-state";
import {
  getMockupImagePath,
  toColorSlug,
} from "lib/editor/mockups";
import { sortSizesForFilter } from "lib/size-sort";

type StockBySku = Record<string, { inStock: boolean; stockLevel: number }>;

type ProductOptions = {
  colors: { name: string; hex: string; image?: string }[];
  availableSizesByColor: Record<string, string[]>;
  stockBySku: StockBySku;
};

const FALLBACK_MAX_STOCK = 999;

function getStockLabel(
  inStock: boolean,
  stockLevel: number
): string | null {
  if (!inStock) return "Out of stock";
  if (stockLevel < 10) return `Only ${stockLevel} left`;
  if (stockLevel === 0) return "In stock";
  return `${stockLevel} in stock`;
}

const VAT_RATE = 0.2;

function workwearLineSubtotal(line: WorkwearCartLine): number {
  const qty = Object.values(line.sizeBreakdown).reduce((a, b) => a + b, 0);
  return line.unitPrice * qty;
}

function isLineCustomised(lineId: string): boolean {
  const states = getSlotStates(lineId);
  return [1, 2, 3].some(
    (slot) =>
      states[slot]?.step4?.previewPngUrl || states[slot]?.step4?.previewPng
  );
}

export default function BasketPage() {
  const router = useRouter();
  const { lines, hydrated, removeLine, updateLine, clearCart } =
    useWorkwearCart();
  const [productOptionsBySlug, setProductOptionsBySlug] = useState<
    Record<string, ProductOptions>
  >({});
  const [localBreakdowns, setLocalBreakdowns] = useState<
    Record<string, Record<string, number>>
  >({});

  useEffect(() => {
    if (lines.length === 0) {
      setProductOptionsBySlug({});
      return;
    }
    const slugs = [...new Set(lines.map((l) => l.productSlug))];
    for (const slug of slugs) {
      fetch(`/api/products/${encodeURIComponent(slug)}/options`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data) return;
          setProductOptionsBySlug((prev) => ({
            ...prev,
            [slug]: {
              colors: data.colors ?? [],
              availableSizesByColor: data.availableSizesByColor ?? {},
              stockBySku: data.stockBySku ?? {},
            },
          }));
        })
        .catch(() => {});
    }
  }, [lines]);

  const stockBySku = Object.values(productOptionsBySlug).reduce<StockBySku>(
    (acc, opts) => ({ ...acc, ...opts.stockBySku }),
    {}
  );

  const subtotal = lines.reduce((sum, l) => sum + workwearLineSubtotal(l), 0);
  const vatAmount = subtotal * VAT_RATE;
  const totalExVat = subtotal;
  const totalIncVat = subtotal + vatAmount;

  const getBreakdown = useCallback(
    (line: WorkwearCartLine) =>
      localBreakdowns[line.id] ?? line.sizeBreakdown,
    [localBreakdowns]
  );

  const getStockForLineSize = useCallback(
    (line: WorkwearCartLine, size: string) => {
      const product = getProductBySlug(line.productSlug);
      if (!product || Object.keys(stockBySku).length === 0)
        return { inStock: true, stockLevel: FALLBACK_MAX_STOCK };
      const sku = getSkuForSizeAndColor(
        product,
        size,
        line.colorIndex,
        line.colorName
      );
      const stock = stockBySku[sku];
      return {
        inStock: stock?.inStock ?? true,
        stockLevel: stock?.stockLevel ?? 0,
      };
    },
    [stockBySku]
  );

  const setBreakdownQty = useCallback(
    (lineId: string, size: string, value: number) => {
      const line = lines.find((l) => l.id === lineId);
      if (!line) return;
      const stock = getStockForLineSize(line, size);
      let qty = Math.max(0, Math.floor(value));
      if (Object.keys(stockBySku).length > 0) {
        if (!stock.inStock) qty = 0;
        else {
          const maxQty =
            stock.stockLevel > 0 ? stock.stockLevel : FALLBACK_MAX_STOCK;
          qty = Math.min(qty, maxQty);
        }
      }
      setLocalBreakdowns((prev) => {
        const current = prev[lineId] ?? {};
        const base = line ? line.sizeBreakdown : {};
        const merged = { ...base, ...current };
        const next = { ...merged };
        if (qty === 0) {
          delete next[size];
        } else {
          next[size] = qty;
        }
        if (Object.keys(next).length === 0) return prev;
        return { ...prev, [lineId]: next };
      });
    },
    [lines, stockBySku, getStockForLineSize]
  );

  const applyLineUpdate = useCallback(
    (lineId: string) => {
      const breakdown = localBreakdowns[lineId];
      if (!breakdown) return;
      const line = lines.find((l) => l.id === lineId);
      let validated = breakdown;
      if (line && Object.keys(stockBySku).length > 0) {
        const next: Record<string, number> = {};
        for (const [size, q] of Object.entries(breakdown)) {
          if (q <= 0) continue;
          const stock = getStockForLineSize(line, size);
          if (!stock.inStock) continue;
          const maxQty =
            stock.stockLevel > 0 ? stock.stockLevel : FALLBACK_MAX_STOCK;
          next[size] = Math.min(q, maxQty);
        }
        validated = next;
      }
      updateLine(lineId, { sizeBreakdown: validated });
      setLocalBreakdowns((prev) => {
        const next = { ...prev };
        delete next[lineId];
        return next;
      });
    },
    [localBreakdowns, lines, stockBySku, getStockForLineSize, updateLine]
  );

  const hasLocalChanges = (lineId: string) =>
    localBreakdowns[lineId] !== undefined;

  const handleProceedToCheckout = useCallback(() => {
    if (lines.length === 0) return;
    router.push("/checkout/start");
  }, [lines, router]);

  const handleClearBasket = useCallback(() => {
    if (
      typeof globalThis.window !== "undefined" &&
      globalThis.window.confirm("Clear entire basket?")
    ) {
      clearCart();
      router.push("/");
    }
  }, [clearCart, router]);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-sm text-neutral-500">Loading basket…</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-semibold text-neutral-900">Basket</h1>
        <div className="mt-8 rounded-lg border border-neutral-200 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-600">Your basket is empty.</p>
          <Link
            href="/category/trousers"
            className="mt-4 inline-block font-medium text-amber-600 hover:text-amber-700"
          >
            Browse workwear
          </Link>
        </div>
      </div>
    );
  }

  const hasUncustomisedLines = lines.some((line) => !isLineCustomised(line.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-neutral-900">Basket</h1>
        {hasUncustomisedLines ? (
          <Link
            href="/editor/customisations"
            className="inline-flex items-center justify-center rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-amber-400"
          >
            CUSTOMISE AND CHECKOUT
          </Link>
        ) : null}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-xs font-medium uppercase tracking-wide text-neutral-600">
              <th className="p-3">Delete</th>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Customised</th>
              <th className="p-3">Size</th>
              <th className="p-3">Colour</th>
              <th className="p-3">Next Day?</th>
              <th className="p-3">Qty</th>
              <th className="p-3 text-right">Price</th>
              <th className="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => {
              const colorSlug = toColorSlug(line.colorName);
              const imageSrc =
                line.image ??
                getMockupImagePath(line.productSlug, colorSlug, "front");
              const breakdown = getBreakdown(line);
              const qty = Object.values(breakdown).reduce((a, b) => a + b, 0);
              const lineTotal = line.unitPrice * qty;
              const customised = isLineCustomised(line.id);
              const editorHref = `/editor/start?lineId=${encodeURIComponent(line.id)}&sku=${encodeURIComponent(line.representativeSku)}&productSlug=${encodeURIComponent(line.productSlug)}&color=${encodeURIComponent(colorSlug)}`;

              return (
                <tr
                  key={line.id}
                  className="border-b border-neutral-200 align-top"
                >
                  <td className="p-3">
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeLine(line.id)}
                      className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                  <td className="p-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                      <img
                        src={imageSrc}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </td>
                  <td className="p-3">
                    <Link
                      href={editorHref}
                      className="font-medium text-neutral-900 hover:text-amber-600"
                    >
                      {line.productName}
                    </Link>
                  </td>
                  <td className="p-3">
                    {customised ? (
                      <span className="text-green-600">✓</span>
                    ) : (
                      <span className="text-neutral-400">—</span>
                    )}
                  </td>
                  <td className="p-3 align-top">
                    <div className="min-w-[220px]">
                      <div className="flex flex-col gap-y-1">
                        {(() => {
                          const product = getProductBySlug(line.productSlug);
                          const opts = productOptionsBySlug[line.productSlug];
                          const availableForColor =
                            opts?.availableSizesByColor[
                              String(line.colorIndex)
                            ] ?? product?.sizes ?? [];
                          const sizes = sortSizesForFilter([
                            ...new Set([
                              ...availableForColor,
                              ...Object.keys(breakdown),
                            ]),
                          ]);
                          return sizes.map((size) => {
                            const sizeQty = breakdown[size] ?? 0;
                            const stock = getStockForLineSize(line, size);
                            const hasStockData =
                              Object.keys(stockBySku).length > 0;
                            const maxQty = hasStockData
                              ? stock.inStock
                                ? (stock.stockLevel > 0
                                    ? stock.stockLevel
                                    : FALLBACK_MAX_STOCK)
                                : 0
                              : undefined;
                            const canIncrease =
                              !hasStockData ||
                              (stock.inStock &&
                                (maxQty === undefined || sizeQty < maxQty));
                            const stockLabel = hasStockData
                              ? getStockLabel(stock.inStock, stock.stockLevel)
                              : null;

                            return (
                              <div
                                key={size}
                                className="flex flex-nowrap items-center gap-x-2 gap-y-0.5"
                              >
                                <span className="w-8 shrink-0 text-xs font-medium text-neutral-600">
                                  {size}
                                </span>
                                {stockLabel ? (
                                  <span
                                    className={`min-w-0 shrink text-[10px] ${
                                      !stock.inStock
                                        ? "text-red-600"
                                        : stock.stockLevel < 10
                                          ? "text-amber-600"
                                          : "text-neutral-500"
                                    }`}
                                    title={stockLabel}
                                  >
                                    {stockLabel}
                                  </span>
                                ) : null}
                                <div className="ml-auto flex shrink-0 items-center gap-0 rounded border border-neutral-300">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${size}`}
                                    onClick={() => {
                                      const current = breakdown[size] ?? 0;
                                      const next = { ...breakdown };
                                      if (current <= 1) {
                                        delete next[size];
                                      } else {
                                        next[size] = current - 1;
                                      }
                                      updateLine(line.id, {
                                        sizeBreakdown: next,
                                      });
                                      setLocalBreakdowns((prev) => {
                                        const p = { ...prev };
                                        delete p[line.id];
                                        return p;
                                      });
                                    }}
                                    disabled={sizeQty <= 0}
                                    className="flex h-7 w-7 shrink-0 items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-50"
                                  >
                                    <MinusIcon className="h-3 w-3" />
                                  </button>
                                  <input
                                    type="number"
                                    min={0}
                                    max={maxQty}
                                    value={sizeQty}
                                    onChange={(e) => {
                                      const v = e.target.value;
                                      const num =
                                        v === ""
                                          ? 0
                                          : Math.max(
                                              0,
                                              Math.floor(
                                                Number.parseFloat(v)
                                              )
                                            );
                                      setBreakdownQty(line.id, size, num);
                                    }}
                                    onFocus={(e) => e.target.select()}
                                    onBlur={() => applyLineUpdate(line.id)}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    readOnly={hasStockData && !stock.inStock}
                                    disabled={hasStockData && !stock.inStock}
                                    className="h-7 w-10 shrink-0 border-0 border-l border-r border-neutral-300 bg-transparent px-1 text-center text-sm disabled:cursor-not-allowed disabled:bg-neutral-100 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                  />
                                  <button
                                    type="button"
                                    aria-label={`Increase ${size}`}
                                    onClick={() => {
                                      const current = breakdown[size] ?? 0;
                                      const stock = getStockForLineSize(
                                        line,
                                        size
                                      );
                                      const hasData =
                                        Object.keys(stockBySku).length > 0;
                                      const max =
                                        hasData && stock.inStock
                                          ? (stock.stockLevel > 0
                                              ? stock.stockLevel
                                              : FALLBACK_MAX_STOCK)
                                          : 0;
                                      const newQty = hasData
                                        ? Math.min(current + 1, max)
                                        : current + 1;
                                      if (newQty === current) return;
                                      const next = {
                                        ...breakdown,
                                        [size]: newQty,
                                      };
                                      updateLine(line.id, {
                                        sizeBreakdown: next,
                                      });
                                      setLocalBreakdowns((prev) => {
                                        const p = { ...prev };
                                        delete p[line.id];
                                        return p;
                                      });
                                    }}
                                    disabled={!canIncrease}
                                    className="flex h-7 w-7 shrink-0 items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                  >
                                    <PlusIcon className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                      {hasLocalChanges(line.id) && (
                        <button
                          type="button"
                          onClick={() => applyLineUpdate(line.id)}
                          className="mt-2 text-xs font-medium text-amber-600 hover:text-amber-700"
                        >
                          Update
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="p-3 text-sm text-neutral-700">
                    {line.colorName}
                  </td>
                  <td className="p-3 text-neutral-500">—</td>
                  <td className="p-3 text-sm">{qty}</td>
                  <td className="p-3 text-right text-sm">
                    {line.unitPrice.toFixed(2)} {line.currency}
                  </td>
                  <td className="p-3 text-right font-medium">
                    {lineTotal.toFixed(2)} {line.currency}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex-1 space-y-4">
          <button
            type="button"
            onClick={handleClearBasket}
            className="flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-800"
          >
            <TrashIcon className="h-4 w-4" />
            Clear basket
          </button>
        </div>

        <div className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-6 lg:w-80">
          <h3 className="mb-4 text-base font-semibold text-neutral-900">
            Order summary
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-600">Sub Total</span>
              <span>
                {subtotal.toFixed(2)} {lines[0]?.currency ?? "GBP"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Standard dispatch</span>
              <span className="text-neutral-500">Calculated at checkout</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">VAT (20%)</span>
              <span>
                {vatAmount.toFixed(2)} {lines[0]?.currency ?? "GBP"}
              </span>
            </div>
            <div className="border-t border-neutral-200 pt-2">
              <div className="flex justify-between font-medium">
                <span>Total (ex VAT)</span>
                <span>
                  {totalExVat.toFixed(2)} {lines[0]?.currency ?? "GBP"}
                </span>
              </div>
              <div className="mt-1 flex justify-between font-medium">
                <span>Total (inc VAT)</span>
                <span>
                  {totalIncVat.toFixed(2)} {lines[0]?.currency ?? "GBP"}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleProceedToCheckout}
            disabled={lines.length === 0}
            className="mt-6 flex w-full items-center justify-center rounded bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}
