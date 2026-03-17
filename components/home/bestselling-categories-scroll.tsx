"use client";

import type { BestsellingCategory } from "components/home/bestselling-categories-config";
import Link from "next/link";
import { useRef } from "react";
import { clsx } from "clsx";

const CARD_WIDTH_MOBILE = 140;
const CARD_WIDTH_DESKTOP = 180;
const GAP = 16;
const SCROLL_CARDS = 2.5;

function scrollAmount(): number {
  if (globalThis.window === undefined)
    return CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
  return globalThis.window.innerWidth >= 768
    ? CARD_WIDTH_DESKTOP * SCROLL_CARDS + GAP * SCROLL_CARDS
    : CARD_WIDTH_MOBILE * SCROLL_CARDS + GAP * SCROLL_CARDS;
}

function CategoryImage({
  imageSrc,
  alt,
  className,
}: Readonly<{
  imageSrc?: string;
  alt: string;
  className?: string;
}>) {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        sizes="(min-width: 768px) 180px, 140px"
      />
    );
  }
  return (
    <div
      className={clsx(
        className,
        "bg-gradient-to-br from-neutral-200 to-neutral-300"
      )}
      aria-hidden
    />
  );
}

export function BestsellingCategoriesScroll({
  categories,
}: Readonly<{ categories: BestsellingCategory[] }>) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = scrollAmount() * (direction === "left" ? -1 : 1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="scrollbar-hide flex gap-4 overflow-x-auto pb-2 scroll-smooth md:gap-5"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className="group flex w-[140px] shrink-0 flex-col focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white md:w-[180px]"
          >
            <span className="relative block aspect-square overflow-hidden rounded-lg">
              <CategoryImage
                imageSrc={cat.imageSrc}
                alt={cat.label}
                className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
              />
            </span>
            <span className="mt-2 block text-center text-sm font-medium text-neutral-700 transition-colors group-hover:text-amber-600">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>

      <div
        className="pointer-events-none absolute right-0 top-0 z-[1] h-full w-16 bg-gradient-to-l from-white to-transparent md:w-24"
        aria-hidden
      />

      <div className="mt-4 flex justify-center gap-2">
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
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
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
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
