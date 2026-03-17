/** UK standard VAT rate (20%). */
export const UK_VAT_RATE = 0.2;

/**
 * Prices in the catalog are stored EX VAT (wholesale/B2B).
 * INC VAT = EX VAT × (1 + VAT rate).
 */
export function exToIncVat(exVat: number): number {
  return Math.round(exVat * (1 + UK_VAT_RATE) * 100) / 100;
}
