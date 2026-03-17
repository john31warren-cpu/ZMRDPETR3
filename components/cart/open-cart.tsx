import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function OpenCart({
  className,
  quantity,
  variant = "light",
}: {
  className?: string;
  quantity?: number;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  return (
    <div
      className={clsx(
        "relative flex h-11 w-11 items-center justify-center rounded-md border transition-colors",
        isDark
          ? "border-white/30 text-white hover:border-white/50 hover:bg-white/10"
          : "border-neutral-200 text-black hover:border-neutral-300"
      )}
    >
      <ShoppingCartIcon
        className={clsx(
          "h-4 transition-all ease-in-out hover:scale-110",
          className,
        )}
      />

      {quantity ? (
        <div
          className={clsx(
            "absolute right-0 top-0 -mr-2 -mt-2 h-4 w-4 rounded-sm text-[11px] font-medium text-white",
            isDark ? "bg-amber-500" : "bg-blue-600"
          )}
        >
          {quantity}
        </div>
      ) : null}
    </div>
  );
}
