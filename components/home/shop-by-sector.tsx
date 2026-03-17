"use client";

import { SECTOR_CARDS } from "components/home/shop-by-sector-config";
import Link from "next/link";

export function ShopBySector() {
  return (
    <section
      className="w-full bg-white px-4 py-12 md:px-6 md:py-16"
      aria-labelledby="shop-by-sector-heading"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <h2
          id="shop-by-sector-heading"
          className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:mb-10 md:text-4xl"
        >
          Shop by Sector
        </h2>

        {/* Grid: 4 cards per row on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {SECTOR_CARDS.map((sector) => (
            <Link
              key={sector.label}
              href={sector.href}
              className="group relative block overflow-hidden rounded-xl border border-neutral-200 shadow-md transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
            >
              <div className="relative aspect-[4/5] min-h-[280px] overflow-hidden md:min-h-[360px]">
                {sector.cta ? (
                  <div className="relative flex h-full flex-col justify-end bg-blue-600 p-6 pb-8">
                    <span className="absolute left-6 right-6 top-1/2 -translate-y-1/2 text-left text-xl font-bold uppercase tracking-wide text-white md:text-2xl">
                      {sector.cta.headline}
                    </span>
                    <span className="text-sm text-white/90">
                      {sector.cta.subtext}
                    </span>
                    <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors group-hover:bg-amber-300">
                      {sector.cta.buttonText}
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                ) : (
                  <>
                    {sector.image ? (
                      <img
                        src={sector.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-neutral-200 to-neutral-300" />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                      aria-hidden
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 pb-8">
                      <span className="text-left text-xl font-bold uppercase tracking-wide text-white md:text-2xl">
                        {sector.label}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors group-hover:bg-amber-300">
                        Shop now
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
