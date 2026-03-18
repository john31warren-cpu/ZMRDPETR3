import type { ProductColor } from "content/products/types";

const VISIBLE_SWATCHES = 8;

type ProductColorSwatchesProps = Readonly<{
  colors: ProductColor[];
  /** Size of swatches. Default "compact" for cards, "default" for detail. */
  size?: "compact" | "default";
}>;

export function ProductColorSwatches({
  colors,
  size = "compact",
}: ProductColorSwatchesProps) {
  if (!colors?.length) return null;

  const visible = colors.slice(0, VISIBLE_SWATCHES);
  const remaining = colors.length - VISIBLE_SWATCHES;

  const swatchSize =
    size === "compact"
      ? "h-4 w-4 min-w-[16px]"
      : "h-8 w-8 min-w-[32px]";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((c, i) => {
        const isLight =
          c.hex.toLowerCase() === "#ffffff" ||
          c.hex.toLowerCase() === "#fff" ||
          (c.hex.startsWith("#") &&
            parseInt(c.hex.slice(1), 16) > 0xf0f0f0);
        return (
          <span
            key={`${c.name}-${c.hex}-${i}`}
            className={`inline-block rounded-full border ${swatchSize} ${
              isLight ? "border-neutral-300" : "border-transparent"
            }`}
            style={{ backgroundColor: c.hex }}
            title={c.name}
            aria-hidden
          />
        );
      })}
      {remaining > 0 ? (
        <span className="text-xs font-medium text-neutral-600">
          +{remaining}
        </span>
      ) : null}
    </div>
  );
}
