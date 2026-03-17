import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { jacketsProducts } from "content/products/jackets/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Jackets",
  description: "Browse jackets for customisation.",
};

const JACKETS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Jackets & Hi-Vis Workwear</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of custom jackets is designed for businesses that need
        practical, professional and durable branded outerwear. At Workwear&Print,
        we offer a wide selection of jackets suitable for everyday uniforms,
        outdoor work, trade teams and promotional use, all available with logo
        printing or embroidery.
      </p>
      <p>
        From softshell jackets and fleeces to hi-vis and construction jackets,
        our collection includes styles for different industries and working
        conditions. Whether you need smart branded outerwear for staff or
        protective jackets for site work, we make it easy to create personalised
        jackets that represent your business professionally.
      </p>
    </div>
  </div>
);

const JACKETS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="jackets-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="jackets-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Branded Jackets for Work, Outdoor Use and Professional Uniforms
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Jackets are an essential part of many professional uniforms,
            especially for teams working outdoors, on construction sites, in
            logistics, facilities management and other demanding environments.
            At Workwear&Print, we offer a wide range of custom jackets that
            combine weather protection, comfort and a professional branded
            appearance.
          </p>
          <p className="mt-3 leading-relaxed">
            Our collection includes softshell jackets, fleeces, padded jackets,
            waterproof jackets, hi-vis jackets and construction outerwear,
            giving businesses reliable options for different industries and
            working conditions. Whether you need lightweight branded outerwear
            for everyday staff use or more protective jackets for site work and
            colder weather, we provide practical solutions that help your team
            stay comfortable while representing your brand.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Custom Jacket Printing and Embroidery
          </h3>
          <p className="leading-relaxed">
            All of our personalised jackets can be customised with professional
            logo printing or embroidery, depending on the garment and the
            finish you want to achieve. Embroidery is often the preferred choice
            for company logos on jackets because it offers a premium, durable
            result, while printing can be ideal for larger branding areas or
            more graphic-based designs.
          </p>
          <p className="mt-3 leading-relaxed">
            Popular branding positions include the chest, sleeves and back,
            allowing businesses to create jackets that are both functional and
            clearly branded. This makes custom jackets a strong choice for
            companies that want staff clothing to look consistent across indoor
            and outdoor roles.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Jackets for Construction, Trade and Everyday Business Use
          </h3>
          <p className="leading-relaxed">
            Our custom branded jackets are suitable for a wide variety of uses,
            including:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>construction and site work</li>
            <li>trade teams and contractors</li>
            <li>warehouse and logistics staff</li>
            <li>facilities and maintenance teams</li>
            <li>outdoor uniforms</li>
            <li>promotional and branded outerwear</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            For businesses in construction and related sectors, hi-vis jackets
            and protective outerwear are especially important. These garments
            help improve visibility on site while giving your workforce a more
            professional and recognisable appearance.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Reliable Custom Outerwear for Teams of All Sizes
          </h3>
          <p className="leading-relaxed">
            At Workwear&Print, we focus on supplying high quality branded
            jackets that perform well in real working environments. Whether you
            are ordering for a small team, a growing business or a larger
            workforce, we aim to provide garments that look professional, feel
            comfortable and stand up to regular use.
          </p>
          <p className="mt-3 leading-relaxed">
            Every order is prepared with care to ensure your branding is applied
            clearly and consistently across the garments you choose. Browse our
            full collection of printed and embroidered jackets above to find the
            right style for your team, industry and working conditions.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function JacketsPage() {
  const products = getProductsWithDisplayColors(jacketsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Jackets"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/jackets/${p.slug}`]))}
        breadcrumbs={[{ label: "Jackets" }]}
        customIntro={JACKETS_INTRO}
      />
      {JACKETS_SEO_CONTENT}
      <Footer />
    </>
  );
}
