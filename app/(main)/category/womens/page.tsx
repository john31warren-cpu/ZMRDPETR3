import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { womensProducts } from "content/products/womens/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Women's",
  description: "Browse women's workwear and branded uniforms for customisation.",
};

const WOMENS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Women&apos;s Workwear and Branded Uniforms</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our collection of women&apos;s workwear is designed to provide comfort,
        durability and a professional appearance for women working across a wide
        range of industries. At Workwear&Print, we supply women&apos;s uniforms
        and work clothing suitable for offices, hospitality, healthcare, retail
        and trade environments.
      </p>
      <p>
        Our garments can be customised with logo printing or embroidery,
        helping businesses create a consistent and professional look for their
        teams.
      </p>
    </div>
  </div>
);

const WOMENS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="womens-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="womens-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Women&apos;s Workwear for Modern Businesses
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Well-designed women&apos;s workwear helps teams maintain a
            professional appearance while ensuring comfort throughout the
            working day. Our range of ladies workwear and uniforms includes
            practical clothing designed specifically to suit women working in
            customer-facing and professional roles.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we supply women&apos;s work clothing suitable for
            a wide variety of industries, helping businesses create branded
            uniforms that represent their company in a professional way.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Women&apos;s Work Uniforms for Many Industries
          </h3>
          <p className="leading-relaxed">
            Our women&apos;s workwear is commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>offices and corporate teams</li>
            <li>hospitality and retail staff</li>
            <li>healthcare professionals</li>
            <li>cleaning and service teams</li>
            <li>trades and technical roles</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments help businesses maintain a smart and consistent team
            appearance while ensuring staff remain comfortable during long
            working days.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Women&apos;s Workwear with Logo Printing or Embroidery
          </h3>
          <p className="leading-relaxed">
            Many businesses choose to customise women&apos;s work uniforms with
            company logos to create a stronger brand identity. At Workwear&Print,
            we offer professional logo embroidery and printing to help
            businesses produce high-quality branded clothing for their teams.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of women&apos;s workwear above to find the right
            uniforms for your workplace.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function WomensPage() {
  const products = getProductsWithDisplayColors(womensProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Women's"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/womens/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Women's" }]}
        customIntro={WOMENS_INTRO}
      />
      {WOMENS_SEO_CONTENT}
      <Footer />
    </>
  );
}
