"use client";

import type { ProductPricingTables } from "content/pricing/types";

type ProductPricingTablesProps = {
  tables: ProductPricingTables;
  currency: string;
  formatPrice: (price: number, currency: string) => string;
  /** When true, uses compact styling for embedding in product details */
  inline?: boolean;
};

function SinglePriceCard({
  title,
  tiers,
  currency,
  formatPrice,
  compact,
}: {
  title: string;
  tiers: ProductPricingTables["blank"];
  currency: string;
  formatPrice: (price: number, currency: string) => string;
  compact?: boolean;
}) {
  const firstTier = tiers[0];
  const price =
    firstTier?.price != null ? (
      formatPrice(firstTier.price, currency)
    ) : (
      <span className="text-blue-600">Contact Us</span>
    );

  return (
    <div
      className={
        compact
          ? "rounded border border-amber-400 bg-white p-2 shadow-sm"
          : "rounded-lg border border-amber-400 bg-white p-4 shadow-sm"
      }
    >
      <h3
        className={
          compact
            ? "mb-1 text-xs font-semibold text-neutral-900"
            : "mb-2 text-sm font-semibold text-neutral-900"
        }
      >
        {title}
      </h3>
      <p
        className={
          compact ? "text-base font-bold text-neutral-900" : "text-xl font-bold text-neutral-900"
        }
      >
        {price}
      </p>
    </div>
  );
}

export default function ProductPricingTables({
  tables,
  currency,
  formatPrice,
  inline = false,
}: ProductPricingTablesProps) {
  return (
    <section
      className={
        inline ? "" : "mt-12 border-t border-neutral-200 pt-8"
      }
    >
      <h2
        className={
          inline ? "mb-3 text-sm font-semibold text-neutral-900" : "mb-6 text-lg font-semibold text-neutral-900"
        }
      >
        Pricing
      </h2>
      <div
        className={
          inline
            ? "grid grid-cols-3 gap-3"
            : "grid grid-cols-1 gap-6 sm:grid-cols-3"
        }
      >
        <SinglePriceCard
          title="Blank pricing"
          tiers={tables.blank}
          currency={currency}
          formatPrice={formatPrice}
          compact={inline}
        />
        <SinglePriceCard
          title="Print"
          tiers={tables.print}
          currency={currency}
          formatPrice={formatPrice}
          compact={inline}
        />
        <SinglePriceCard
          title="Embroidery"
          tiers={tables.embroidery}
          currency={currency}
          formatPrice={formatPrice}
          compact={inline}
        />
      </div>
    </section>
  );
}
