import { SectorProductPage } from "components/sector/SectorProductPage";
import Footer from "components/layout/footer";
import { getProductsForSector, SECTOR_CONFIG_MAP } from "content/sectors/sector-config";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ sector: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { sector } = await props.params;
  const config = SECTOR_CONFIG_MAP.get(sector);
  if (!config) return { title: "Sector" };
  const title = config.pageTitle ?? `Personalised ${config.label} Workwear`;
  return {
    title,
    description: `Browse ${config.label.toLowerCase()} workwear for custom print and embroidery.`,
  };
}

const HealthcareSeoContent = () => (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="healthcare-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="healthcare-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Professional Healthcare Uniforms for Medical and Care Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <p className="leading-relaxed">
          Healthcare professionals require uniforms that are comfortable, hygienic and suitable for long working hours. Our collection of healthcare uniforms and medical workwear is designed to support nurses, care assistants and healthcare staff working in busy clinical environments.
        </p>
        <p className="leading-relaxed">
          At Workwear&Print, we provide healthcare clothing that helps teams maintain a professional appearance while ensuring comfort and practicality throughout the working day.
        </p>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Healthcare Uniforms for Clinics, Care Homes and Medical Practices
          </h3>
          <p className="leading-relaxed">
            Our healthcare workwear is commonly used in:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>care homes and nursing homes</li>
            <li>dental clinics and medical practices</li>
            <li>hospitals and healthcare centres</li>
            <li>beauty and aesthetic clinics</li>
            <li>physiotherapy and therapy centres</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These uniforms help staff present a clean and professional appearance while working in healthcare environments where hygiene and presentation are important.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Healthcare Uniforms for Professional Teams
          </h3>
          <p className="leading-relaxed">
            Many healthcare organisations choose branded healthcare uniforms to create a consistent and professional team identity. At Workwear&Print, we offer logo embroidery and printing to help healthcare providers personalise their uniforms with their organisation&apos;s branding.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of healthcare uniforms above to find practical and professional clothing for your medical or care team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const FacilitiesSeoContent = () => (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="facilities-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="facilities-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Workwear for Cleaning, Maintenance and Facilities Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <p className="leading-relaxed">
          Facilities management professionals require clothing that is practical, comfortable and suitable for a wide range of daily tasks. Our collection of facilities workwear includes garments designed for cleaning teams, maintenance staff and property service professionals who need reliable uniforms for busy working environments.
        </p>
        <p className="leading-relaxed">
          At Workwear&Print, we provide workwear for facilities management teams including polo shirts, hoodies, work trousers, tabards, hi-vis clothing and other practical garments used across many industries.
        </p>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Uniforms for Cleaning and Property Management Companies
          </h3>
          <p className="leading-relaxed">
            Our facilities management uniforms are commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>cleaning companies</li>
            <li>maintenance and repair teams</li>
            <li>property management businesses</li>
            <li>caretakers and janitorial staff</li>
            <li>facilities service providers</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Branded uniforms help these teams maintain a professional appearance while working across offices, commercial buildings and residential properties.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Workwear for Facilities Professionals
          </h3>
          <p className="leading-relaxed">
            Many facilities companies choose branded workwear to create a consistent team identity and improve brand visibility while working on-site. At Workwear&Print, we offer logo printing and embroidery to help businesses customise uniforms with their company branding.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of facilities management workwear above to find practical uniforms for your team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const TransportLogisticsSeoContent = () => (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="transport-logistics-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="transport-logistics-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Workwear for Transport, Delivery and Warehouse Teams
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <p className="leading-relaxed">
          Workers in transport and logistics roles need clothing that is comfortable, durable and suitable for long working hours. Our collection of logistics workwear and transport uniforms is designed for delivery drivers, warehouse staff and logistics professionals who require reliable clothing for busy working environments.
        </p>
        <p className="leading-relaxed">
          At Workwear&Print, we supply practical garments commonly used by transport and logistics teams, including hi-vis clothing, work trousers, jackets, hoodies and branded uniforms designed for everyday use.
        </p>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Uniforms for Logistics Companies and Delivery Drivers
          </h3>
          <p className="leading-relaxed">
            Our transport and logistics workwear is commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>delivery and courier companies</li>
            <li>warehouse and distribution centres</li>
            <li>logistics and transport firms</li>
            <li>removals and moving companies</li>
            <li>freight and supply chain teams</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Branded uniforms help businesses create a professional and recognisable team appearance while improving visibility and safety during daily operations.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Workwear for Transport Businesses
          </h3>
          <p className="leading-relaxed">
            Many logistics and transport companies choose branded workwear to present a consistent and professional image. At Workwear&Print, we offer logo embroidery and printing to help businesses customise uniforms with their company branding.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of transport and logistics workwear above to find practical clothing for your team.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const ConstructionSeoContent = () => (
  <section
    className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16"
    aria-labelledby="construction-seo-heading"
  >
    <div className="mx-auto max-w-[1600px] px-4 md:px-6">
      <h2
        id="construction-seo-heading"
        className="mb-8 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl"
      >
        Durable Construction Workwear for Trade Professionals
      </h2>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600">
        <p className="leading-relaxed">
          Construction workers need clothing that is durable, comfortable and suitable for physically demanding environments. Our range of construction workwear includes practical garments designed for builders, contractors and tradespeople who require reliable clothing for everyday work.
        </p>
        <p className="leading-relaxed">
          At Workwear&Print, we supply workwear for construction teams including hi-vis clothing, work trousers, jackets, hoodies and other essential garments used across building sites and trade environments.
        </p>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Branded Construction Workwear for Teams and Companies
          </h3>
          <p className="leading-relaxed">
            Many construction companies choose branded construction workwear to create a professional and recognisable team appearance. Customising uniforms with company logos helps businesses present a consistent image while working on site or meeting clients.
          </p>
          <p className="mt-3 leading-relaxed">
            Our personalised construction workwear can be customised using professional embroidery or printing, helping businesses produce high-quality branded uniforms for their teams.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-semibold text-neutral-900">
            Construction Clothing for Builders and Contractors
          </h3>
          <p className="leading-relaxed">
            Our construction workwear is commonly used by:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 pl-2 leading-relaxed">
            <li>building contractors</li>
            <li>electricians and plumbers</li>
            <li>roofing companies</li>
            <li>groundworkers and engineers</li>
            <li>construction and infrastructure teams</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            These garments are designed to support workers in demanding environments while maintaining comfort and durability.
          </p>
          <p className="mt-3 leading-relaxed">
            Browse our range of construction workwear above to find reliable clothing for your team or project.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default async function SectorPage(props: Props) {
  const { sector } = await props.params;
  const config = SECTOR_CONFIG_MAP.get(sector);
  if (!config) notFound();

  const productsWithCategory = getProductsForSector(sector);
  const productHrefMap: Record<string, string> = Object.fromEntries(
    productsWithCategory.map((p) => [
      p.slug,
      `/product/${p.categorySlug}/${p.slug}`,
    ])
  );

  const introText =
    config.introText ??
    `Quality workwear for ${config.label.toLowerCase()} with custom print or embroidery options. Order your ideal custom ${config.label.toLowerCase()} workwear below.`;

  return (
    <>
      <SectorProductPage
        sectorLabel={config.label}
        sectorSlug={config.slug}
        pageTitle={config.pageTitle}
        products={productsWithCategory}
        productHrefMap={productHrefMap}
        introText={introText}
        categorySlugs={config.categorySlugs}
        categoryCards={config.categoryCards}
      />
      {sector === "construction" && <ConstructionSeoContent />}
      {sector === "healthcare" && <HealthcareSeoContent />}
      {sector === "transport-logistics" && <TransportLogisticsSeoContent />}
      {sector === "facilities" && <FacilitiesSeoContent />}
      <Footer />
    </>
  );
}
