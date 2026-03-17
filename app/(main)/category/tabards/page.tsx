import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { tabardsProducts } from "content/products/tabards/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Tabards",
  description: "Browse work tabards and practical staff uniforms for customisation.",
};

const TABARDS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Work Tabards and Practical Staff Uniforms</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of work tabards is designed for staff who require practical,
        protective and comfortable workwear for everyday tasks. At Workwear&Print,
        we supply tabards for cleaning teams, care staff, hospitality workers
        and service businesses who need reliable clothing that is easy to wear
        and suitable for busy working environments.
      </p>
    </div>
  </div>
);

const TABARDS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="tabards-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="tabards-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Practical Tabards for Cleaning, Care and Service Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Tabards are a simple and practical solution for many workplaces where
            staff need protective clothing that can be worn over everyday
            uniforms. Our collection of work tabards is commonly used by
            cleaning teams, care assistants, hospitality staff and retail
            workers who require comfortable and functional workwear.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we provide tabards for professional uniforms that
            are designed to offer durability and ease of movement throughout
            the working day. These garments help protect clothing while
            maintaining a tidy and professional appearance.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Tabards for Care Homes, Cleaning Teams and Hospitality Staff
          </h3>
          <p className="leading-relaxed">
            Our work tabards are commonly used in:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>care homes and healthcare environments</li>
            <li>cleaning and maintenance teams</li>
            <li>nurseries and childcare services</li>
            <li>catering and hospitality workplaces</li>
            <li>retail and service businesses</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments provide practical coverage while allowing staff to
            move comfortably during busy shifts.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Reliable Workwear for Everyday Tasks
          </h3>
          <p className="leading-relaxed">
            Quality tabards are designed to support staff who need practical
            clothing for everyday duties. Our collection offers durable garments
            suitable for a range of industries where comfort, protection and
            practicality are important.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of work tabards above to find the right style for
            your workplace or team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function TabardsPage() {
  const products = getProductsWithDisplayColors(tabardsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Tabards"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/tabards/${p.slug}`])
        )}
        breadcrumbs={[{ label: "Tabards" }]}
        customIntro={TABARDS_INTRO}
      />
      {TABARDS_SEO_CONTENT}
      <Footer />
    </>
  );
}
