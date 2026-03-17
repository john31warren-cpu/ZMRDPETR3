"use client";

import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import type { C2OProduct } from "lib/c2o/products";
import Link from "next/link";
import { useRef } from "react";

const CARD_WIDTH_MOBILE = 160;
const CARD_WIDTH_DESKTOP = 200;
const GAP = 16;
const SCROLL_CARDS = 2.5;

function scrollAmount(): number {
  if (globalThis.window === undefined) return CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
  return globalThis.window.innerWidth >= 768
    ? CARD_WIDTH_DESKTOP * SCROLL_CARDS + GAP * SCROLL_CARDS
    : CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
}

export function BestsellingWorkwearScroll({
  products,
}: Readonly<{ products: C2OProduct[] }>) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = scrollAmount() * (direction === "left" ? -1 : 1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (products.length === 0) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-colors hover:bg-neutral-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 md:left-2"
        aria-label="Scroll left"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto px-12 pb-2 scroll-smooth md:gap-5 md:px-14"
        style={{
          scrollbarWidth: "thin",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {products.map((product) => (
          <Link
            key={product.sku}
            href={`/product/sku/${encodeURIComponent(product.sku)}`}
            className="group flex w-[160px] shrink-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white md:w-[200px]"
          >
            <span className="relative block aspect-square overflow-hidden bg-neutral-50">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt=""
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 200px, 160px"
                />
              ) : (
                <span
                  className="block h-full w-full bg-gradient-to-br from-neutral-200 to-neutral-300"
                  aria-hidden
                />
              )}
            </span>
            <div className="flex flex-1 flex-col gap-1 p-4">
              <div className="flex items-center gap-1 text-neutral-500" aria-hidden>
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1 text-xs">(5)</span>
              </div>
              <span className="line-clamp-2 text-sm font-semibold text-neutral-900">
                {product.productName}
              </span>
              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-sm font-bold text-neutral-900">View</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors group-hover:border-amber-400 group-hover:bg-amber-50 group-hover:text-amber-600">
                  <ShoppingBagIcon className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-colors hover:bg-neutral-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 md:right-2"
        aria-label="Scroll right"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent md:w-24"
        aria-hidden
      />
    </div>
  );
}
