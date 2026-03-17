import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { ppeProducts } from "content/products/ppe/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "PPE",
  description: "Browse PPE safety equipment for construction and workplaces.",
};

const PPE_INTRO = (
  <div className="mb-8">
    <h1 className="mb-6 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
      <span className="text-amber-500">PPE Safety Equipment for Construction and Workplaces</span>
    </h1>
    <div className="space-y-4 text-neutral-600 leading-relaxed">
      <p>
        Our range of PPE safety equipment is designed to protect workers in
        demanding environments such as construction sites, warehouses and
        industrial workplaces. At Workwear&Print, we supply essential personal
        protective equipment including safety boots, helmets, gloves, masks, ear
        protection and safety eyewear.
      </p>
      <p>
        These products help businesses maintain safe working conditions while
        ensuring employees have reliable protection for everyday tasks.
      </p>
    </div>
  </div>
);

const PPE_SEO_CONTENT = (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="ppe-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="ppe-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Essential PPE for Construction, Warehousing and Industrial Work
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <div>
          <p className="leading-relaxed">
            Personal Protective Equipment (PPE) plays an essential role in
            maintaining safety across many industries. Our collection of PPE
            workwear and safety equipment is designed for construction workers,
            warehouse teams, maintenance staff and contractors who require
            reliable protection on the job.
          </p>
          <p className="mt-3 leading-relaxed">
            At Workwear&Print, we provide a range of workplace safety equipment
            including safety boots, hard hats, protective gloves, respirator
            masks, ear defenders and safety glasses. These items help protect
            workers from potential hazards while supporting compliance with
            workplace safety standards.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            PPE Equipment for Professional Work Environments
          </h3>
          <p className="leading-relaxed">
            Our PPE safety equipment is commonly used in:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>construction and building sites</li>
            <li>logistics and warehouse operations</li>
            <li>manufacturing and industrial workplaces</li>
            <li>facilities management and maintenance teams</li>
            <li>engineering and trade professionals</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Reliable PPE ensures workers remain protected while carrying out
            demanding tasks in environments where safety is critical.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Reliable Safety Equipment for Everyday Protection
          </h3>
          <p className="leading-relaxed">
            Quality PPE equipment helps businesses maintain safe and efficient
            workplaces. Our range of protective workwear and safety gear is
            designed to offer comfort, durability and dependable protection for
            workers across many industries.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our collection of PPE safety equipment above to find the right
            protective gear for your workplace.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function PPEPage() {
  const products = getProductsWithDisplayColors(ppeProducts);
  return (
    <>
      <ProductListingWithFilters
        title="PPE"
        products={products}
        productHrefMap={Object.fromEntries(
          products.map((p) => [p.slug, `/product/ppe/${p.slug}`])
        )}
        breadcrumbs={[{ label: "PPE" }]}
        customIntro={PPE_INTRO}
      />
      {PPE_SEO_CONTENT}
      <Footer />
    </>
  );
}
