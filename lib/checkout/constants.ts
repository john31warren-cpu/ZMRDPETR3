export type ShippingOption = "economy" | "standard";

export const SHIPPING_PRICES: Record<ShippingOption, number> = {
  economy: 4.99,
  standard: 5.79,
};
