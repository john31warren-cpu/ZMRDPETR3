import Link from "next/link";

export function BestSellersBanner() {
  return (
    <section
      className="w-full px-4 py-4 md:px-6 md:py-6"
      aria-labelledby="best-sellers-heading"
    >
      <Link
        href="/category/trousers"
        id="best-sellers-heading"
        className="block w-full rounded-xl bg-neutral-800 px-6 py-5 text-center text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 md:py-6 md:text-xl"
      >
        Best sellers
      </Link>
    </section>
  );
}
