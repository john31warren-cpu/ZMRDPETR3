import Link from "next/link";
import Footer from "components/layout/footer";
import { getAllProductsForSelect } from "content/products/category-registry";
import SizeGuidesContent from "components/size-guides/SizeGuidesContent";

export const metadata = {
  title: "Size Guides",
  description:
    "Find detailed size information for our clothing products. Size charts by product type, measurement guides, and how to measure for the perfect fit.",
};

export default function SizeGuidesPage() {
  const products = getAllProductsForSelect();
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Size <span className="text-amber-400">Guides</span>
            </h1>
            <p className="text-lg text-neutral-300">
              Find the right fit with our comprehensive size charts and
              measurement guides.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <Link href="/help" className="hover:text-neutral-700">
              Help
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">Size Guides</span>
          </nav>

          <SizeGuidesContent products={products} />
        </div>
      </div>
      <Footer />
    </>
  );
}
