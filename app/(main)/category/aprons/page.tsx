import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { apronsProducts } from "content/products/aprons/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Aprons",
  description: "Browse custom aprons and hospitality workwear for customisation.",
};

const APRONS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Aprons and Hospitality Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of custom aprons is designed for hospitality teams, restaurants,
        cafés and service businesses that require practical and professional
        workwear. At Workwear&Print, we offer branded aprons that can be
        customised with logo printing or embroidery, helping your staff maintain
        a clean, professional and recognisable appearance.
      </p>
    </div>
  </div>
);

const APRONS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="aprons-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="aprons-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Branded Aprons for Restaurants, Cafés and Hospitality Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Aprons are an essential part of hospitality workwear, helping staff
            stay clean and presentable while working in busy service
            environments. Our collection of work aprons is designed for
            restaurants, cafés, bars, catering companies and other hospitality
            businesses that require durable and professional uniforms.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we supply a variety of custom aprons that can be
            personalised with your company logo. Branded aprons help create a
            consistent look for your team while reinforcing your brand in
            customer-facing environments.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Practical Workwear for Hospitality and Service Businesses
          </h3>
          <p className="leading-relaxed">
            Our hospitality aprons are commonly used in:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>restaurants and cafés</li>
            <li>bars and hospitality venues</li>
            <li>catering companies</li>
            <li>bakeries and food preparation teams</li>
            <li>barbers and hair salons</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments combine durability with practicality, making them
            ideal for environments where both hygiene and presentation matter.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Aprons with Logo Printing or Embroidery
          </h3>
          <p className="leading-relaxed">
            All of our personalised aprons can be customised using professional
            logo printing or embroidery, depending on the material and design.
            Whether you prefer a subtle embroidered logo or a larger printed
            design, branded aprons help your team look professional while
            representing your business.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of custom aprons above to find the right style for
            your workplace or hospitality team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function ApronsPage() {
  const products = getProductsWithDisplayColors(apronsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Aprons"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/aprons/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Aprons" }]}
        customIntro={APRONS_INTRO}
      />
      {APRONS_SEO_CONTENT}
      <Footer />
    </>
  );
}
