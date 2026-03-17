import Link from "next/link";

export function PromotionalBanners() {
  return (
    <section
      className="w-full px-4 py-10 md:px-6 md:py-14"
      aria-label="Promotional offers"
    >
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        <Link
          href="/category/trousers"
          className="group relative block overflow-hidden rounded-xl shadow-lg transition-shadow hover:shadow-xl"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-white/90">
                Sale now on
              </span>
              <span className="mt-2 text-4xl font-extrabold text-white drop-shadow-md md:text-5xl">
                15% off
              </span>
              <span className="mt-1 text-sm font-medium text-white/90">
                All selected brands
              </span>
              <span className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors group-hover:bg-amber-400 group-hover:border-amber-400">
                Shop now
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </div>
        </Link>

        <Link
          href="/category/hi-vis"
          className="group relative block overflow-hidden rounded-xl shadow-lg transition-shadow hover:shadow-xl"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-neutral-800">
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-neutral-800/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-white/90">
                Special offer
              </span>
              <span className="mt-2 text-2xl font-bold text-white md:text-3xl">
                High visibility workwear
              </span>
              <span className="mt-1 text-lg font-semibold text-amber-400">
                Start from £29
              </span>
              <span className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-white bg-transparent px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors group-hover:bg-amber-400 group-hover:border-amber-400 group-hover:text-neutral-900">
                Shop now
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
