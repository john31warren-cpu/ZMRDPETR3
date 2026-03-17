import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { poloShirtsProducts } from "content/products/polo-shirts/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Polo shirts",
  description: "Browse polo shirts for customisation.",
};

const POLO_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">Custom Polo Shirts</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our custom polo shirts are a popular choice for businesses looking for
        smart, durable and professional branded clothing. At Workwear&Print, we
        offer a wide range of polo shirts suitable for logo embroidery and
        printing, making them ideal for uniforms, office teams, trade staff,
        hospitality and everyday workwear.
      </p>
    </div>
  </div>
);

const POLO_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="polo-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="polo-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Why Choose Custom Polo Shirts?
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Polo shirts remain one of the most popular choices for branded
            workwear because they combine a smart appearance with everyday
            comfort and durability. They suit a wide range of industries, from
            offices and showrooms to hospitality, trades, logistics and
            customer-facing teams. A well-branded polo helps create a consistent
            look across your staff while giving your business a more professional
            image.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, our custom polo shirts can be personalised with
            logo embroidery or printing, depending on the style of branding you
            want to achieve. Embroidered polos are especially popular for company
            uniforms thanks to their premium finish, while printed polos are
            ideal for larger designs, bold graphics or event branding.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Professional Polo Shirt Printing and Embroidery
          </h3>
          <p className="leading-relaxed">
            We customise polo shirts using professional production methods
            designed to deliver a clean, durable and consistent result. Whether
            you need a subtle embroidered chest logo or a larger back print,
            every order is prepared with care to ensure your branding looks
            sharp on the finished garment.
          </p>
          <p className="mt-3 leading-relaxed">
            Our range includes polo shirts suitable for:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>company uniforms</li>
            <li>hospitality and retail teams</li>
            <li>trade and contractor staff</li>
            <li>events and promotional use</li>
            <li>schools, clubs and organisations</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            From practical everyday garments to more premium styles, we offer
            personalised polo shirts to suit different budgets, industries and
            branding requirements.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Custom Polo Shirts for Business, Events and Teams
          </h3>
          <p className="leading-relaxed">
            Polo shirts are a strong choice when you want clothing that looks
            smarter than a t-shirt but still feels practical for daily wear.
            They work especially well for businesses that want staff uniforms
            to feel approachable, professional and comfortable throughout the
            day.
          </p>
          <p className="mt-3 leading-relaxed">
            Our collection includes options for different fits, colours and
            fabric weights, making it easier to choose polos that match your
            brand identity and working environment. Whether you are ordering
            for a small team or a larger workforce, our branded polo shirts are
            designed to help your business stand out for the right reasons.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            FAQ About Personalised Polo Shirts
          </h3>
          <dl className="space-y-4">
            <div>
              <dt className="font-semibold text-neutral-900">
                What is better for polo shirts, embroidery or printing?
              </dt>
              <dd className="mt-1 leading-relaxed">
                For most business uniforms, embroidery is the most popular
                option because it gives a smart, long-lasting and professional
                finish. Printing can be a better choice for larger artwork, bold
                graphics or more detailed designs.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">
                Are polo shirts suitable for workwear?
              </dt>
              <dd className="mt-1 leading-relaxed">
                Yes. Polo shirts are one of the most versatile types of workwear
                clothing. They are ideal for office staff, warehouse teams,
                trades, hospitality, retail and many other industries where
                comfort and presentation both matter.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">
                Can I add my logo to the chest, back or sleeve?
              </dt>
              <dd className="mt-1 leading-relaxed">
                Yes. Depending on the garment you choose, we can apply your
                branding to a range of positions including chest, back and
                sleeve placements.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">
                Can I order different sizes and colours?
              </dt>
              <dd className="mt-1 leading-relaxed">
                Yes. You can order a mix of sizes and colours to suit your team,
                provided the product style supports the combination you need.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">
                Are custom polo shirts good for events and promotional use?
              </dt>
              <dd className="mt-1 leading-relaxed">
                Absolutely. Polo shirts are often used for exhibitions, branded
                events, golf days, teamwear and promotional clothing because they
                offer a more polished look than standard t-shirts.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">
                What garments go well with polo shirts?
              </dt>
              <dd className="mt-1 leading-relaxed">
                Polo shirts work well with hoodies, fleeces, jackets and work
                trousers, making them an excellent base layer for a complete
                branded uniform.
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Why Order Polo Shirts from Workwear&Print?
          </h3>
          <p className="leading-relaxed">
            At Workwear&Print, we focus on producing high quality custom polo
            shirts that help businesses create a professional, consistent and
            reliable image. We offer practical styles for everyday uniforms as
            well as premium options for companies that want a smarter finish.
            Every order is prepared with attention to detail so your branding
            looks clean, sharp and fit for purpose.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of printed and embroidered polo shirts above to
            find the right style for your team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function PoloShirtsPage() {
  const products = getProductsWithDisplayColors(poloShirtsProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Polo shirts"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/polo-shirts/${p.slug}`]))}
        breadcrumbs={[{ label: "Polo shirts" }]}
        customIntro={POLO_INTRO}
      />
      {POLO_SEO_CONTENT}
      <Footer />
    </>
  );
}
