import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { scrubsProducts } from "content/products/scrubs/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Scrubs",
  description: "Browse medical scrubs and healthcare workwear for customisation.",
};

const SCRUBS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Medical Scrubs and Healthcare Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of medical scrubs is designed for healthcare professionals who
        require comfortable, practical and professional uniforms. At Workwear&Print,
        we supply healthcare scrubs and medical workwear suitable for clinics,
        care homes, dental practices and healthcare teams who need reliable
        clothing for everyday use.
      </p>
    </div>
  </div>
);

const SCRUBS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="scrubs-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="scrubs-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Scrubs for Healthcare and Medical Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Scrubs are an essential part of healthcare uniforms, providing
            comfort, hygiene and practicality for professionals working in busy
            medical environments. Our collection of medical scrubs is designed
            for nurses, care assistants, clinic staff and healthcare
            professionals who need clothing that supports long shifts and daily
            tasks.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer healthcare scrubs that combine comfort
            with a clean, professional appearance. These garments are suitable
            for a wide range of healthcare settings where both hygiene and
            presentation are important.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Scrubs for Clinics, Care Homes and Medical Practices
          </h3>
          <p className="leading-relaxed">
            Our medical scrubs are commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>private clinics and medical centres</li>
            <li>dental practices</li>
            <li>care homes and nursing homes</li>
            <li>healthcare support staff</li>
            <li>beauty and aesthetic clinics</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments help healthcare teams maintain a professional
            appearance while ensuring comfort during demanding working days.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Comfortable and Practical Healthcare Uniforms
          </h3>
          <p className="leading-relaxed">
            Quality healthcare workwear allows professionals to move
            comfortably while maintaining a hygienic and professional
            appearance. Our scrubs uniforms are designed to provide the
            durability and practicality needed for everyday healthcare work.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of medical scrubs above to find the right uniforms
            for your healthcare team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function ScrubsPage() {
  const products = getProductsWithDisplayColors(scrubsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Scrubs"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/scrubs/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Scrubs" }]}
        customIntro={SCRUBS_INTRO}
      />
      {SCRUBS_SEO_CONTENT}
      <Footer />
    </>
  );
}
