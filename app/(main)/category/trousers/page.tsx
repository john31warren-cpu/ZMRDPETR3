import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { trousersProducts } from "content/products/trousers/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Trousers",
  description: "Browse work trousers for customisation.",
};

const TROUSERS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Work Trousers and Trade Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of work trousers is designed for durability, comfort and
        everyday performance in demanding working environments. At Workwear&Print,
        we supply professional workwear trousers suitable for construction
        teams, trade professionals, warehouse staff and outdoor workers who need
        reliable clothing for daily tasks.
      </p>
    </div>
  </div>
);

const TROUSERS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="trousers-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="trousers-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Durable Work Trousers for Construction and Trade Professionals
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Work trousers are an essential part of professional workwear
            uniforms, providing protection, comfort and practical features for
            demanding jobs. Our collection of workwear trousers is designed for
            tradespeople, contractors, construction workers and industrial teams
            who require clothing that performs well throughout the working day.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer a range of construction trousers and
            trade workwear built to withstand tough conditions while remaining
            comfortable and functional. Many styles include reinforced fabrics,
            multiple tool pockets and flexible materials designed to support
            movement during physical work.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Practical Workwear for Everyday Use
          </h3>
          <p className="leading-relaxed">
            Our work trousers are commonly used across industries such as:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>construction and building trades</li>
            <li>maintenance and facilities teams</li>
            <li>logistics and warehouse operations</li>
            <li>engineering and manufacturing</li>
            <li>outdoor work environments</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments are designed to combine durability with practical
            functionality, making them a reliable choice for workers who depend
            on their clothing every day.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Workwear for Your Team
          </h3>
          <p className="leading-relaxed">
            Whether you are sourcing clothing for a small trade team or a
            larger workforce, our workwear trousers provide a dependable
            solution for professional uniforms. Combined with branded polos,
            hoodies or hi-vis jackets, they help create a complete and practical
            workwear setup for your staff.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of work trousers above to find the right style for
            your industry and working environment.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function TrousersPage() {
  const products = getProductsWithDisplayColors(trousersProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Trousers"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/trousers/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Trousers" }]}
        customIntro={TROUSERS_INTRO}
      />
      {TROUSERS_SEO_CONTENT}
      <Footer />
    </>
  );
}
