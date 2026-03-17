/**
 * Round a price to a "nice" retail value (£X.99, £X.49, or whole number).
 * Used for blank product display prices after mark-up.
 */
export function roundToNicePrice(price: number): number {
  if (price <= 0) return 0;
  const p = Math.round(price * 100) / 100;
  const whole = Math.floor(p);
  const frac = p - whole;

  if (p < 20) {
    // Under £20: round up to next .99 (e.g. 17.87 → 18.99)
    const next = frac > 0 ? whole + 1 : whole;
    return next + 0.99;
  }
  if (p < 50) {
    // £20–£50: .99 or .49
    const cand99 = whole + 0.99;
    const cand49 = whole + 0.49;
    return p <= whole + 0.5 ? cand49 : cand99;
  }
  // £50+: whole number
  return frac >= 0.5 ? whole + 1 : whole;
}
