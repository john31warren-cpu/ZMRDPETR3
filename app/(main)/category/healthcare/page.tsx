import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { healthcareProducts } from "content/products/healthcare/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Healthcare",
  description: "Browse healthcare tunics and medical workwear for customisation.",
};

const HEALTHCARE_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Healthcare Tunics and Medical Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of healthcare tunics is designed for professionals working in
        medical and care environments. At Workwear&Print, we supply comfortable
        and durable medical tunics suitable for nurses, care assistants, clinic
        staff and healthcare teams who require practical uniforms for everyday
        use.
      </p>
    </div>
  </div>
);

const HEALTHCARE_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="healthcare-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="healthcare-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Healthcare Tunics for Medical and Care Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Healthcare tunics are a key part of many medical uniforms, providing
            comfort, hygiene and a professional appearance for staff working in
            busy healthcare environments. Our medical tunics are commonly used
            by nurses, care assistants, clinic teams and care home staff who
            require practical clothing designed for long shifts and daily use.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer a range of healthcare workwear that
            combines comfort with a professional look. These garments are
            designed to support healthcare professionals who need reliable
            uniforms that remain comfortable throughout demanding working days.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Tunics for Clinics, Care Homes and Healthcare Staff
          </h3>
          <p className="leading-relaxed">
            Our healthcare tunics are suitable for a wide variety of settings,
            including:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>care homes and nursing homes</li>
            <li>private clinics and medical centres</li>
            <li>dental practices</li>
            <li>beauty and aesthetic clinics</li>
            <li>healthcare support services</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments help staff maintain a clean, professional appearance
            while ensuring comfort and practicality in everyday work.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Comfortable and Professional Medical Uniforms
          </h3>
          <p className="leading-relaxed">
            Healthcare teams rely on uniforms that allow them to move
            comfortably while maintaining a professional and hygienic look.
            Our medical tunics are designed to support daily healthcare work
            while helping teams present a consistent and trustworthy
            appearance.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of healthcare tunics above to find the right
            uniform for your medical or care team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function HealthcarePage() {
  const products = getProductsWithDisplayColors(healthcareProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Healthcare"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/healthcare/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Healthcare" }]}
        customIntro={HEALTHCARE_INTRO}
      />
      {HEALTHCARE_SEO_CONTENT}
      <Footer />
    </>
  );
}
