import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { shirtsProducts } from "content/products/shirts/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Shirts",
  description: "Browse custom shirts and corporate workwear for customisation.",
};

const SHIRTS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Shirts and Corporate Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of custom shirts is designed for businesses that require
        professional and presentable uniforms. At Workwear&Print, we supply
        corporate shirts and work shirts that can be customised with logo
        printing or embroidery, making them ideal for offices, hospitality
        teams and customer-facing staff.
      </p>
    </div>
  </div>
);

const SHIRTS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="shirts-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="shirts-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Shirts for Business and Corporate Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Shirts are a popular choice for businesses that want their staff to
            maintain a smart and professional appearance. Our collection of work
            shirts and corporate shirts is designed for companies that require
            reliable uniforms suitable for office environments, hospitality
            teams and professional services.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer a range of custom shirts that can be
            personalised with company logos using embroidery or printing.
            Branded shirts help businesses create a consistent look across their
            teams while reinforcing brand identity in customer-facing roles.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Corporate Shirts for Offices, Hospitality and Events
          </h3>
          <p className="leading-relaxed">
            Our business shirts are commonly used in:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>offices and corporate environments</li>
            <li>hotels and hospitality venues</li>
            <li>customer service teams</li>
            <li>conferences and events</li>
            <li>professional uniforms for staff</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments are designed to combine comfort with a professional
            appearance, making them suitable for daily work environments where
            presentation matters.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Shirts with Logo Printing or Embroidery
          </h3>
          <p className="leading-relaxed">
            All of our corporate shirts can be customised using professional
            embroidery or printing, allowing businesses to create uniforms that
            reflect their brand identity while maintaining a polished and
            professional look.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of custom shirts above to find the right style for
            your team or workplace.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function ShirtsPage() {
  const products = getProductsWithDisplayColors(shirtsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Shirts"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/shirts/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Shirts" }]}
        customIntro={SHIRTS_INTRO}
      />
      {SHIRTS_SEO_CONTENT}
      <Footer />
    </>
  );
}
