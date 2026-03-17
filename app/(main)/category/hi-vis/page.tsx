import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { hi_visProducts } from "content/products/hi-vis/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Hi vis",
  description: "Browse hi-vis workwear for customisation.",
};

const HI_VIS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Hi-Vis Vests and High Visibility T-Shirts</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of hi-vis vests and high visibility t-shirts is designed for
        businesses that require safe, visible and professional workwear. At
        Workwear&Print, we supply high quality hi-vis clothing that can be
        customised with logo printing or embroidery, making it ideal for
        construction teams, logistics staff, contractors and site workers.
      </p>
    </div>
  </div>
);

const HI_VIS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="hi-vis-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="hi-vis-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Branded Hi-Vis Workwear for Construction and Site Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            High visibility clothing is essential for many industries where
            safety and visibility are critical. Our hi-vis vests and t-shirts
            are commonly used across construction, logistics, maintenance,
            warehousing and other outdoor environments where staff need to remain
            clearly visible throughout the working day.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer a wide selection of custom hi-vis
            workwear that can be branded with your company logo. Adding your
            logo to high visibility garments helps create a professional and
            recognisable appearance while ensuring your team remains compliant
            with workplace safety requirements.
          </p>
          <p className="mt-3 leading-relaxed">
            Our hi-vis clothing range includes lightweight safety vests for
            warmer conditions as well as breathable high visibility t-shirts
            designed for everyday work. These garments are a practical choice
            for teams that require both comfort and safety while working
            outdoors or on busy sites.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Printing and Embroidery for Hi-Vis Clothing
          </h3>
          <p className="leading-relaxed">
            All of our high visibility garments can be customised using
            professional logo printing or embroidery, depending on the material
            and branding style you prefer. Logos are most commonly applied to
            the chest or back of the garment, helping your team remain clearly
            identifiable on site.
          </p>
          <p className="mt-3 leading-relaxed">
            Branded hi-vis clothing is widely used for:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>construction and building sites</li>
            <li>logistics and delivery teams</li>
            <li>warehouse staff</li>
            <li>maintenance and facilities teams</li>
            <li>contractors and trade professionals</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            With the right combination of visibility, durability and branding,
            custom hi-vis vests and t-shirts help businesses maintain both
            safety standards and a professional company image.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function HiVisPage() {
  const products = getProductsWithDisplayColors(hi_visProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Hi vis"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/hi-vis/${p.slug}`]))}
        breadcrumbs={[{ label: "Hi vis" }]}
        customIntro={HI_VIS_INTRO}
      />
      {HI_VIS_SEO_CONTENT}
      <Footer />
    </>
  );
}

