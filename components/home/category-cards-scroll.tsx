"use client";

import type { ShopByCategoryItem } from "components/home/shop-by-category-config";
import Link from "next/link";
import { useRef } from "react";
import { clsx } from "clsx";

const CARD_WIDTH_MOBILE = 160;
const CARD_WIDTH_DESKTOP = 220;
const GAP = 16;
const SCROLL_CARDS = 2;

function scrollAmount(): number {
  if (typeof window === "undefined")
    return CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
  return window.innerWidth >= 768
    ? CARD_WIDTH_DESKTOP * SCROLL_CARDS + GAP * SCROLL_CARDS
    : CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
}

export function CategoryCardsScroll({
  categories,
}: Readonly<{ categories: ShopByCategoryItem[] }>) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = scrollAmount() * (direction === "left" ? -1 : 1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2 pl-4 pr-4 md:pl-6 md:pr-6">
      <div
        ref={scrollRef}
        className="scrollbar-hide flex flex-1 gap-4 overflow-x-auto pb-2 scroll-smooth"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className="group relative flex w-[160px] shrink-0 flex-col overflow-hidden rounded-xl shadow-md transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white md:w-[220px]"
          >
            <div className="aspect-[4/5] overflow-hidden">
              {cat.imageSrc ? (
                <img
                  src={cat.imageSrc}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 220px, 160px"
                />
              ) : (
                <div
                  className={clsx(
                    "h-full w-full bg-gradient-to-br from-neutral-200 to-neutral-300"
                  )}
                  aria-hidden
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                aria-hidden
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-center p-4 text-center">
              <span className="text-base font-bold uppercase tracking-wide text-white md:text-lg">
                {cat.label}
              </span>
              <span className="mt-2 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-neutral-900 transition-colors group-hover:bg-amber-300">
                Shop Now
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-colors hover:bg-neutral-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Scroll left"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scroll("right")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-colors hover:bg-neutral-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Scroll right"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
