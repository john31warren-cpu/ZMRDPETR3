import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { hoodiesProducts } from "content/products/hoodies/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Hoodies",
  description: "Browse hoodies for customisation.",
};

const HOODIES_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Personalised Hoodies</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of personalised hoodies is ideal for businesses, teams, events
        and branded everyday wear. At Workwear&Print, we offer high quality
        hoodies that can be personalised with logo printing or embroidery, making
        them a popular choice for workwear, staff uniforms, promotional clothing
        and casual branded apparel.
      </p>
      <p>
        Choose from a variety of styles, colours and fits, including pullover
        and zip hoodies, and create branded hoodies that are comfortable,
        professional and built for regular use.
      </p>
    </div>
  </div>
);

const HOODIES_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="hoodies-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="hoodies-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Branded Hoodies for Work, Teams and Events
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Hoodies are one of the most practical choices for branded workwear
            and casual team clothing. They offer warmth, comfort and a relaxed
            professional look, which makes them ideal for staff uniforms, trade
            teams, logistics, schools, clubs, events and promotional use. At
            Workwear&Print, we provide a wide selection of custom hoodies that
            can be personalised with your company logo using professional
            printing or embroidery.
          </p>
          <p className="mt-3 leading-relaxed">
            Our range includes classic pullover hoodies, zip hoodies and heavier
            styles suitable for everyday workwear. Whether you need something
            simple for regular use or a more premium garment for branded
            merchandise or teamwear, we offer hoodies in different colours, fits
            and fabric options to suit your requirements.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Custom Hoodie Printing and Embroidery
          </h3>
          <p className="leading-relaxed">
            All of our personalised hoodies can be customised with high quality
            logo printing or embroidery, depending on the look and finish you
            want to achieve. Embroidery is a popular option for businesses that
            want a smart, durable and professional result, while printed hoodies
            are ideal for larger graphics, bold branding and promotional designs.
          </p>
          <p className="mt-3 leading-relaxed">
            Popular customisation areas include the chest, back and sleeves,
            allowing you to create hoodies that fit your branding properly.
            Whether you need a subtle embroidered chest logo or a larger back
            print for visibility, we can help you create custom printed hoodies
            that look clean, consistent and built for regular wear.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Hoodies for Businesses, Schools and Organisations
          </h3>
          <p className="leading-relaxed">
            Our custom hoodies are suitable for a wide range of uses, including:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>staff uniforms</li>
            <li>trade and contractor workwear</li>
            <li>school leavers&apos; hoodies</li>
            <li>team and club clothing</li>
            <li>promotional events</li>
            <li>branded merchandise</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Because hoodies are comfortable and versatile, they are a popular
            option for businesses and groups looking for clothing that works
            both on the job and away from it. They pair especially well with
            polo shirts, t-shirts, jackets and work trousers as part of a
            complete branded uniform.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Results with a Reliable Finish
          </h3>
          <p className="leading-relaxed">
            At Workwear&Print, we focus on producing high quality branded
            hoodies that help businesses and organisations present a
            professional image. Every order is prepared carefully so that your
            logo looks sharp, well positioned and suitable for the garment you
            choose.
          </p>
          <p className="mt-3 leading-relaxed">
            Whether you are ordering a few hoodies for a small team or larger
            quantities for staff, events or merchandise, our goal is to provide
            custom clothing that is comfortable, durable and finished to a high
            standard.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our full range of printed and embroidered hoodies above to
            find the right style for your brand.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function HoodiesPage() {
  const products = getProductsWithDisplayColors(hoodiesProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Hoodies"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/hoodies/${p.slug}`]))}
        breadcrumbs={[{ label: "Hoodies" }]}
        customIntro={HOODIES_INTRO}
        useMainImageForGrid={true}
      />
      {HOODIES_SEO_CONTENT}
      <Footer />
    </>
  );
}
