export type ShippingOption = "economy" | "standard";

/** Price per printing application (ex VAT). Matches checkout order summary. */
export const PRINTING_APPLICATION_PRICE = 5.99;

export const SHIPPING_PRICES: Record<ShippingOption, number> = {
  economy: 4.99,
  standard: 5.79,
};

/** Days until delivery (conservative estimate). Used for "Delivered on or before [date]". */
export const DELIVERY_DAYS: Record<ShippingOption, number> = {
  economy: 14,
  standard: 10,
};

/** Human-readable delivery time range for display. */
export const DELIVERY_DAY_RANGE: Record<ShippingOption, string> = {
  economy: "14 days",
  standard: "7–10 days",
};

/** Add days to a date and format as "Wednesday 1 Apr". */
export function formatDeliveryDate(baseDate: Date, days: number): string {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + days);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
  }).format(d);
}
