import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { capsAndHatsProducts } from "content/products/caps-and-hats/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Caps & hats",
  description: "Browse caps and hats for customisation.",
};

const CAPS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Hats and Branded Headwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of custom hats is a practical and professional way to extend
        your branding across uniforms, workwear and promotional clothing. At
        Workwear&Print, we offer branded caps, beanies and personalised headwear
        that can be customised with your logo using high quality embroidery or
        print, depending on the style.
      </p>
      <p>
        Ideal for staff uniforms, outdoor work, events and branded merchandise,
        our custom headwear helps businesses create a more complete and
        recognisable look. Browse our collection to find personalised hats that
        combine comfort, visibility and professional branding.
      </p>
    </div>
  </div>
);

const CAPS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="caps-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="caps-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Branded Hats for Workwear, Teams and Events
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Custom hats are a simple but effective way to extend your branding
            beyond standard uniforms. Whether you are looking for embroidered
            caps for staff uniforms, warm beanies for outdoor teams or branded
            headwear for events and promotions, personalised hats help create a
            consistent and recognisable look.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we offer a wide selection of custom hats and caps
            that can be branded with your company logo using professional
            embroidery or print. These garments are popular for construction
            teams, trade staff, hospitality workers, sports clubs and
            promotional events where visibility and brand recognition are
            important.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Embroidery and Logo Branding
          </h3>
          <p className="leading-relaxed">
            Most personalised hats are customised using embroidery because it
            provides a durable, textured and premium finish that works
            especially well on caps and beanies. Our production process ensures
            that logos remain clear and consistent across every item, helping
            your branding stand out while maintaining a professional appearance.
          </p>
          <p className="mt-3 leading-relaxed">
            Our custom headwear options include:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>embroidered baseball caps</li>
            <li>personalised beanies</li>
            <li>branded snapback hats</li>
            <li>promotional caps for events</li>
            <li>headwear for staff uniforms and teams</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These options allow businesses and organisations to create branded
            accessories that complement their uniforms or promotional clothing.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Practical Headwear for Businesses and Organisations
          </h3>
          <p className="leading-relaxed">
            Branded hats are commonly used for:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>company uniforms</li>
            <li>construction and trade teams</li>
            <li>sports clubs and teams</li>
            <li>promotional campaigns</li>
            <li>events and branded merchandise</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Because they are practical and highly visible, custom hats and caps
            are often used to reinforce brand identity while also providing
            comfort for staff working outdoors or attending events.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Custom Headwear Designed to Represent Your Brand
          </h3>
          <p className="leading-relaxed">
            At Workwear&Print, we focus on delivering high quality personalised
            hats that combine comfort, durability and professional branding.
            Each order is prepared carefully to ensure that logos are applied
            cleanly and positioned correctly on every garment.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of embroidered hats and custom caps above to find
            the right style for your business, team or event.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function CapsAndHatsPage() {
  const products = getProductsWithDisplayColors(capsAndHatsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Caps & Hats"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/caps-and-hats/${p.slug}`]))}
        breadcrumbs={[{ label: "Caps & Hats" }]}
        customIntro={CAPS_INTRO}
      />
      {CAPS_SEO_CONTENT}
      <Footer />
    </>
  );
}
