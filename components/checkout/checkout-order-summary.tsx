"use client";

import { useWorkwearCart, type WorkwearCartLine } from "components/cart/workwear-cart-context";
import { useCheckout } from "components/checkout/checkout-context";
import { getSlotStates } from "lib/editor/build-state";
import { getMockupImagePath, toColorSlug } from "lib/editor/mockups";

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

export function CheckoutOrderSummary() {
  const { lines } = useWorkwearCart();
  const { shippingPrice } = useCheckout();

  const subtotal = lines.reduce((sum, l) => sum + workwearLineSubtotal(l), 0);
  const vatAmount = (subtotal + shippingPrice) * VAT_RATE;
  const totalExVat = subtotal + shippingPrice;
  const totalIncVat = totalExVat + vatAmount;
  const currency = lines[0]?.currency ?? "GBP";
  const totalItems = lines.reduce(
    (sum, l) => sum + Object.values(l.sizeBreakdown).reduce((a, b) => a + b, 0),
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4 text-base font-semibold text-neutral-900">Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Sub-Total</span>
            <span>
              {subtotal.toFixed(2)} {currency}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Delivery</span>
            <span>
              {shippingPrice.toFixed(2)} {currency}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">VAT</span>
            <span>
              {vatAmount.toFixed(2)} {currency}
            </span>
          </div>
          <div className="border-t border-neutral-200 pt-2">
            <div className="flex justify-between font-medium">
              <span>Total (ex VAT)</span>
              <span>
                {totalExVat.toFixed(2)} {currency}
              </span>
            </div>
            <div className="mt-1 flex justify-between font-medium">
              <span>Total (inc VAT)</span>
              <span>
                {totalIncVat.toFixed(2)} {currency}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-base font-semibold text-neutral-900">Product</h3>
        <p className="mb-3 text-sm text-neutral-600">Total Items: {totalItems}</p>
        <div className="space-y-4">
          {lines.map((line) => {
            const colorSlug = toColorSlug(line.colorName);
            const imageSrc =
              line.image ??
              getMockupImagePath(line.productSlug, colorSlug, "front");
            const qty = Object.values(line.sizeBreakdown).reduce(
              (a, b) => a + b,
              0
            );
            const lineTotal = line.unitPrice * qty;
            const customised = isLineCustomised(line.id);
            const sizeStr = Object.entries(line.sizeBreakdown)
              .filter(([, v]) => v > 0)
              .map(([s, v]) => `${s}×${v}`)
              .join(", ");

            return (
              <div
                key={line.id}
                className="flex gap-3 rounded border border-neutral-200 bg-white p-3"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                  <img
                    src={imageSrc}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-neutral-900">
                    {line.productName}
                  </p>
                  <p className="text-xs text-neutral-600">
                    Qty {qty} | {sizeStr} | {line.colorName}
                  </p>
                  <p className="mt-1 text-xs">
                    {customised ? (
                      <span className="text-green-600">Customised ✓</span>
                    ) : (
                      <span className="text-neutral-400">—</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {lineTotal.toFixed(2)} {currency}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-base font-semibold text-neutral-900">
          Customisation Prices
        </h3>
        <div className="space-y-1 text-sm text-neutral-600">
          <p>1 x Origination Charge (Print Logo): Free</p>
          <p>
            {totalItems} x Printing Application: £
            {(totalItems * 5.99).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
