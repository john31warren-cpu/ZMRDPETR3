import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import type { Metadata } from "next";
import Link from "next/link";
import { buildAllProductsAndHrefMap } from "lib/all-products";

export const metadata: Metadata = {
  title: "Custom Clothing | All Products – Workwear & Print",
  description:
    "Browse our full range of custom clothing and workwear. Personalised t-shirts, polo shirts, hoodies, jackets, hi-vis and more. Print and embroidery on quality garments. Next-working-day delivery available.",
};

const LINK_CLASS =
  "font-medium text-amber-600 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-700 hover:decoration-amber-500";

const CUSTOM_CLOTHING_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Workwear and Branded Clothing</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        At Workwear&Print, we supply high quality custom workwear and branded
        clothing that can be personalised with professional printing or
        embroidery. Our range includes{" "}
        <Link href="/category/t-shirts" className={LINK_CLASS}>
          t-shirts
        </Link>
        ,{" "}
        <Link href="/category/polo-shirts" className={LINK_CLASS}>
          polo shirts
        </Link>
        ,{" "}
        <Link href="/category/hoodies" className={LINK_CLASS}>
          hoodies
        </Link>
        ,{" "}
        <Link href="/category/jackets" className={LINK_CLASS}>
          jackets
        </Link>
        ,{" "}
        <Link href="/category/caps-and-hats" className={LINK_CLASS}>
          caps
        </Link>{" "}
        and{" "}
        <Link href="/category/hi-vis" className={LINK_CLASS}>
          hi-vis workwear
        </Link>
        , making it easy for businesses to create consistent and professional
        uniforms.
      </p>
      <p>
        Browse our full collection below and choose the garments that best
        represent your brand. Every item can be customised with your company
        logo for a clean and professional finish.
      </p>
    </div>
  </div>
);

const ALL_PRODUCTS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="seo-content-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="seo-content-heading"
        className="sr-only"
      >
        Custom clothing and workwear from Workwear&Print
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Wide Choice of Custom Workwear and Branded Clothing
          </h3>
          <p className="leading-relaxed">
            At Workwear&Print we offer a wide selection of professional clothing
            that can be customised with your company logo through high quality
            printing or embroidery. Our collection includes durable workwear
            designed for a wide range of industries, from construction and
            logistics to healthcare, facilities management and corporate
            environments.
          </p>
          <p className="mt-3 leading-relaxed">
            Our range includes{" "}
            <Link href="/category/hi-vis" className={LINK_CLASS}>
              high visibility clothing
            </Link>
            , protective{" "}
            <Link href="/category/jackets" className={LINK_CLASS}>
              jackets
            </Link>
            ,{" "}
            <Link href="/category/polo-shirts" className={LINK_CLASS}>
              polo shirts
            </Link>
            ,{" "}
            <Link href="/category/hoodies" className={LINK_CLASS}>
              hoodies
            </Link>
            ,{" "}
            <Link href="/category/trousers" className={LINK_CLASS}>
              work trousers
            </Link>{" "}
            and other garments designed for everyday use. These options allow
            businesses to create practical and professional uniforms that help
            teams look consistent and represent their brand with confidence,
            especially in demanding outdoor environments.
          </p>
          <p className="mt-3 leading-relaxed">
            In addition to workwear for adults, we also offer customised clothing
            suitable for schools, clubs and events. This includes personalised{" "}
            <Link href="/category/t-shirts" className={LINK_CLASS}>
              t-shirts
            </Link>
            ,{" "}
            <Link href="/category/polo-shirts" className={LINK_CLASS}>
              polo shirts
            </Link>{" "}
            and other garments that can be branded with logos, names or designs.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Printing and Embroidery for Custom Clothing
          </h3>
          <p className="leading-relaxed">
            Every garment we produce is customised using professional equipment
            and modern production techniques. Our advanced printing technology
            ensures vibrant colours, sharp detail and excellent durability,
            helping your branding stand out on any type of clothing.
          </p>
          <p className="mt-3 leading-relaxed">
            We use several professional printing methods depending on the
            garment and design, including DTG printing, DTF printing and screen
            printing. This allows us to choose the most suitable technique to
            achieve the best results for each order.
          </p>
          <p className="mt-3 leading-relaxed">
            Our embroidery service delivers the same level of precision and
            consistency. Using premium Madeira threads and advanced Tajima
            embroidery machines, our experienced team prepares every design to
            ensure it can be accurately stitched onto garments while maintaining
            clarity and durability.
          </p>
          <p className="mt-3 leading-relaxed">
            By combining modern equipment with careful preparation of artwork, we
            ensure every logo is applied cleanly and professionally so that your
            finished clothing looks exactly as intended.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Trusted Custom Workwear Supplier
          </h3>
          <p className="leading-relaxed">
            Workwear&Print specialises in creating branded clothing for
            businesses across Camberley and surrounding areas. Our goal is to
            provide reliable custom workwear that helps companies present a
            professional image while maintaining comfort and durability for
            everyday use.
          </p>
          <p className="mt-3 leading-relaxed">
            Whether you need clothing for a small team or a larger workforce, we
            can produce customised garments with no strict minimum order
            requirements. For larger orders we also offer competitive pricing,
            helping businesses reduce the cost per item when ordering in bulk.
          </p>
          <p className="mt-3 leading-relaxed">
            If you need assistance choosing the right garments, preparing your
            logo or placing an order, our team is always available to help guide
            you through the process.{" "}
            <Link href="/contact" className={LINK_CLASS}>
              Get in touch
            </Link>{" "}
            and we&apos;ll ensure the final result meets your expectations.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function AllProductsPage() {
  const { products, productHrefMap } = buildAllProductsAndHrefMap();

  return (
    <>
      <ProductListingWithFilters
        title="Custom Clothing"
        products={products}
        productHrefMap={productHrefMap}
        breadcrumbs={[
          { label: "All products", href: undefined },
        ]}
        customIntro={CUSTOM_CLOTHING_INTRO}
      />
      {ALL_PRODUCTS_SEO_CONTENT}
      <Footer />
    </>
  );
}
