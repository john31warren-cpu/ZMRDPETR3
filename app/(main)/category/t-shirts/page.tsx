import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { tShirtsProducts } from "content/products/t-shirts/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";
import Link from "next/link";

export const metadata = {
  title: "T-shirts",
  description: "Browse t-shirts for customisation.",
};

const T_SHIRTS_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom T-Shirt Printing & Embroidery</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        At Workwear&Print, we supply high quality custom t-shirts for businesses,
        events, schools, clubs and promotional use. Our range includes
        professional t-shirt printing and embroidery for company uniforms,
        branded clothing, merchandise and everyday workwear.
      </p>
      <p>
        Whether you need printed t-shirts with your company logo, embroidered
        branding, custom text or personalised designs, we offer reliable
        solutions for a wide range of industries and requirements. From durable
        workwear t-shirts to softer styles for retail, events or leisurewear,
        our collection is designed to combine comfort, quality and a
        professional finish.
      </p>
      <p>
        Browse our full range of personalised t-shirts below and choose the
        right style for your brand.
      </p>
    </div>
  </div>
);

const LINK_CLASS =
  "font-medium text-amber-600 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-700 hover:decoration-amber-500";

const T_SHIRTS_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="t-shirts-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="t-shirts-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Why Choose Workwear&Print for Custom T-Shirts?
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            At Workwear&Print, we supply professional custom t-shirts for
            businesses, events, schools, clubs and promotional use. Our range is
            designed to give customers reliable choices for t-shirt printing and
            embroidery, whether you need branded workwear, merchandise, team
            clothing or event apparel.
          </p>
          <p className="mt-3 leading-relaxed">
            We offer a wide selection of styles, colours and fits, making it
            easy to find the right garment for your brand. From practical
            everyday workwear t-shirts to softer styles for retail, hospitality
            or promotional campaigns, our collection is built to deliver
            comfort, durability and a professional finish.
          </p>
          <p className="mt-3 leading-relaxed">
            Our t-shirts can be customised with company logos, text and designs
            using high quality print and embroidery methods. We use professional
            production techniques to achieve clear detail, strong colour and
            long-lasting results across a wide range of garments.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            T-Shirts for Work, Events and Everyday Branding
          </h3>
          <p className="leading-relaxed">
            Our collection includes men&apos;s, women&apos;s and children&apos;s
            t-shirts, giving businesses and organisations more flexibility when
            ordering branded clothing for different teams and age groups.
            Whether you need lightweight t-shirts for warmer weather, classic
            cotton styles for general use or durable garments for everyday
            uniforms, we provide options to suit different industries and
            budgets.
          </p>
          <p className="mt-3 leading-relaxed">
            Custom t-shirts are a popular choice for:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>company uniforms</li>
            <li>promotional events</li>
            <li>schools and clubs</li>
            <li>branded merchandise</li>
            <li>charity campaigns</li>
            <li>hospitality and leisure teams</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            With a broad range of trusted garment options available, you can
            choose the style that best suits your project and customise it with
            printing or embroidery for a clean, professional look.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Reliable T-Shirt Printing with a Professional Finish
          </h3>
          <p className="leading-relaxed">
            Every order at Workwear&Print is handled with care to ensure your
            branding looks sharp and consistent across every garment. Our team
            checks artwork before production and uses professional equipment to
            achieve high quality results that reflect your brand properly.
          </p>
          <p className="mt-3 leading-relaxed">
            Whether you are ordering a small run of personalised t-shirts or
            sourcing larger quantities for a team or event, we focus on
            delivering branded clothing that looks professional, feels
            comfortable and performs well in everyday use.
          </p>
          <p className="mt-3 leading-relaxed">
            If you need help choosing the right t-shirt, print method or branding
            option, our team is here to help you find the best solution for your
            order.{" "}
            <Link href="/contact" className={LINK_CLASS}>
              Get in touch
            </Link>{" "}
            and we&apos;ll guide you through the process.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function TShirtsPage() {
  const products = getProductsWithDisplayColors(tShirtsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="T-shirts"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/t-shirts/${p.slug}`]))}
        breadcrumbs={[{ label: "T-shirts" }]}
        customIntro={T_SHIRTS_INTRO}
      />
      {T_SHIRTS_SEO_CONTENT}
      <Footer />
    </>
  );
}
