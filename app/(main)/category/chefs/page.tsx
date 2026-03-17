import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { chefsProducts } from "content/products/chefs/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Chefs",
  description: "Browse chef uniforms and professional kitchen workwear for customisation.",
};

const CHEFS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Chef Uniforms and Professional Kitchen Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of chef uniforms is designed for professional kitchens,
        restaurants and catering teams who require practical and comfortable
        workwear. At Workwear&Print, we supply chef jackets, aprons and kitchen
        workwear that can be customised with logo printing or embroidery to
        create a professional and recognisable uniform for your team.
      </p>
    </div>
  </div>
);

const CHEFS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="chefs-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="chefs-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Chef Workwear for Restaurants and Catering Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Chef uniforms are an important part of professional kitchen workwear,
            helping staff maintain a clean, organised and professional appearance
            in busy hospitality environments. Our range of chef jackets and
            catering uniforms is designed to provide comfort, durability and
            practicality for chefs and kitchen teams working long hours.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer custom chef workwear that can be
            personalised with your company logo, making it easier for
            restaurants, catering companies and hospitality businesses to
            create a consistent and professional team look.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Chef Clothing for Hospitality and Food Service Businesses
          </h3>
          <p className="leading-relaxed">
            Our chef uniforms are commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>restaurants and cafés</li>
            <li>catering companies</li>
            <li>hotels and hospitality venues</li>
            <li>bakeries and food preparation teams</li>
            <li>professional kitchen staff</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments help teams maintain a professional appearance while
            ensuring comfort and practicality during busy kitchen operations.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Chef Jackets and Catering Uniforms
          </h3>
          <p className="leading-relaxed">
            All of our chef jackets and kitchen workwear can be customised using
            logo printing or embroidery, allowing businesses to reinforce their
            brand while maintaining a clean and professional kitchen uniform.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of chef uniforms above to find the right clothing
            for your kitchen or catering team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function ChefsPage() {
  const products = getProductsWithDisplayColors(chefsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Chefs"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/chefs/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Chefs" }]}
        customIntro={CHEFS_INTRO}
      />
      {CHEFS_SEO_CONTENT}
      <Footer />
    </>
  );
}
