import Link from "next/link";

export function ForBusinesses() {
  return (
    <section
      className="w-full bg-neutral-900 px-4 py-10 md:py-12"
      aria-labelledby="for-businesses-heading"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:justify-center md:gap-8">
        <p
          id="for-businesses-heading"
          className="text-center text-lg font-medium text-white md:text-left md:text-xl"
        >
          Orders from 100+ pieces? Custom pricing and dedicated support.
        </p>
        <Link
          href="/bulk"
          className="shrink-0 inline-flex items-center gap-2 rounded-lg border-2 border-amber-400 bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300 hover:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
        >
          For businesses
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
