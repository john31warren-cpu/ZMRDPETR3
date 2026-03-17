import Footer from "components/layout/footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bulk Workwear Orders | 100+ Wearers | Custom Uniform Solutions",
  description:
    "Corporate workwear for 100+ wearers. Custom branded uniforms, volume pricing, dedicated support and flexible fulfilment. Order bulk polo shirts, t-shirts, hi-vis and more.",
};

const TRUST_BAR_ITEMS = [
  "Volume Pricing",
  "Dedicated Support",
  "Multi-Site Delivery",
  "Built for Larger Orders",
];

const B2B_TRUST_ITEMS = [
  "Volume Pricing Available",
  "Dedicated Bulk Support",
  "Multi-Site Fulfilment",
  "Reliable UK Delivery",
];

const BENEFITS = [
  {
    title: "Volume Pricing",
    text: "Better value for larger orders and repeat buying, with pricing designed for growing teams.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Dedicated Support",
    text: "A simple, responsive service for businesses ordering uniforms at scale.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Flexible Fulfilment",
    text: "Single delivery, multi-site delivery or staged supply depending on how your business operates.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: "Scalable Ordering",
    text: "From 100 garments to ongoing uniform supply, we support businesses as they grow.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

const SECTORS = [
  {
    label: "Construction",
    href: "/sector/construction",
    image: "/construction-workwear-camberley.png",
    text: "Hi-vis, jackets and branded site uniforms for builders and contractors.",
  },
  {
    label: "Healthcare",
    href: "/sector/healthcare",
    image: "/healthcare-workwear-camberley.png",
    text: "Professional uniforms for care homes, clinics and healthcare teams.",
  },
  {
    label: "Logistics",
    href: "/sector/transport-logistics",
    image: "/transport-logistics-workwear-camberley.png",
    text: "Workwear for drivers, warehouse staff and transport teams.",
  },
  {
    label: "Facilities",
    href: "/sector/facilities",
    image: "/facilities-workwear-camberley.png",
    text: "Reliable branded uniforms for cleaning, maintenance and property services teams.",
  },
];

const PROCESS_STEPS = [
  {
    step: 1,
    title: "Tell us what your team needs",
    text: "Share your garment requirements, branding and estimated quantities.",
  },
  {
    step: 2,
    title: "We help you choose the right setup",
    text: "We recommend the most suitable garments, branding methods and ordering approach.",
  },
  {
    step: 3,
    title: "Approve your quote and artwork",
    text: "Once everything is confirmed, we prepare your order for production.",
  },
  {
    step: 4,
    title: "Production and fulfilment",
    text: "Your uniforms are produced, packed and delivered to one site or multiple locations.",
  },
];

const USE_CASES = [
  "New team uniform rollouts",
  "Multi-site businesses",
  "Seasonal staff onboarding",
  "Repeat branded clothing orders",
  "Growing teams standardising uniforms",
];

export default function BulkPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* 1. HERO SECTION */}
        <section
          className="relative overflow-hidden bg-neutral-900"
          aria-labelledby="bulk-hero-heading"
        >
          <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12 lg:min-h-[480px]">
            <div className="flex flex-col justify-center px-4 py-16 lg:col-span-7 lg:py-24 lg:pl-12 xl:pl-16">
              <h1
                id="bulk-hero-heading"
                className="mb-4 text-3xl font-bold uppercase tracking-tight text-white md:text-4xl lg:text-5xl xl:text-6xl"
              >
                Bulk Workwear for
                <br />
                <span className="text-amber-400">Teams of 100+</span>
              </h1>
              <p className="mb-8 max-w-xl text-lg text-neutral-300">
                Professional branded uniforms for growing businesses, multi-site teams and large organisations. Benefit from volume pricing, dedicated support and reliable fulfilment built for larger orders.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
                >
                  Get a Quote
                </Link>
                <a
                  href="tel:08000122602"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-neutral-900"
                >
                  Call 0800 012 2602
                </a>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <div className="grid grid-cols-2 gap-2 p-4 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4 lg:p-8 lg:pr-12 xl:pr-16">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-auto lg:row-span-2">
                  <img
                    src="/bulk-hero-team.png?v=2"
                    alt="Professional team in branded workwear uniforms"
                    className="h-full w-full object-cover"
                    sizes="(min-width: 1024px) 40vw, 50vw"
                  />
                </div>
                <div className="hidden lg:block">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative aspect-square overflow-hidden rounded-xl">
                      <img
                        src="/construction-workwear-camberley.png"
                        alt="Construction workwear"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-xl">
                      <img
                        src="/healthcare-workwear-camberley.png"
                        alt="Healthcare workwear"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST BAR */}
        <section className="border-y border-neutral-300 bg-neutral-100 py-7 md:py-9">
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-10">
              {TRUST_BAR_ITEMS.map((item) => (
                <p
                  key={item}
                  className="text-center text-base font-semibold text-neutral-900"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTRO SECTION */}
        <section className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl">
                  Bulk workwear{" "}
                  <span className="text-amber-400">made simple</span>
                </h2>
                <p className="text-base text-neutral-600 leading-relaxed md:text-lg">
                  Workwear&Print specialises in bulk workwear orders for businesses with 100 or more wearers. Whether you need branded polo shirts, t-shirts, hi-vis clothing, work trousers or healthcare uniforms, we offer volume pricing, custom embroidery and printing, and flexible fulfilment options.
                </p>
                <p className="mt-4 text-base text-neutral-600 leading-relaxed md:text-lg">
                  Our on-demand production model means no minimum order. From a single jacket for a new starter to thousands of garments for events or large teams. We dispatch direct to wearers or multiple sites, and we can provide dedicated portals for regular uniform management.
                </p>
                <p className="mt-4 text-base text-neutral-600 leading-relaxed md:text-lg">
                  Contact us for a custom quote and dedicated support for your bulk workwear requirements.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[280px]">
                <img
                  src="/bulk-intro-team.png"
                  alt="Professional team in branded workwear uniforms"
                  className="h-full w-full object-cover object-center"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. BENEFITS SECTION */}
        <section
          className="border-t border-neutral-200 bg-neutral-50 py-20 md:py-24"
          aria-labelledby="bulk-benefits-heading"
        >
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <h2
              id="bulk-benefits-heading"
              className="mb-14 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl"
            >
              Built for larger uniform orders
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-md transition-shadow hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 text-amber-400">
                    {item.icon}
                  </div>
                  <h3 className="mb-3 text-lg font-bold uppercase tracking-wide text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="text-base text-neutral-600 leading-relaxed">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SECTORS SECTION */}
        <section
          className="border-t border-neutral-200 bg-white py-20 md:py-24"
          aria-labelledby="sectors-heading"
        >
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <h2
              id="sectors-heading"
              className="mb-14 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl"
            >
              Bulk uniform solutions across key sectors
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SECTORS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-bold uppercase tracking-wide text-neutral-900">
                      {item.label}
                    </h3>
                    <p className="text-base text-neutral-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PROCESS SECTION */}
        <section
          className="border-t border-neutral-200 bg-neutral-50 py-20 md:py-24"
          aria-labelledby="process-heading"
        >
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <h2
              id="process-heading"
              className="mb-14 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl"
            >
              How bulk ordering works
            </h2>
            <div className="mx-auto max-w-5xl">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="relative">
                    <div className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-lg font-bold text-white">
                      {item.step}
                    </div>
                    <h3 className="mb-3 text-lg font-bold uppercase tracking-wide text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="text-base text-neutral-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. ORDER TYPES / USE CASES SECTION */}
        <section
          className="border-t border-neutral-200 bg-white py-20 md:py-24"
          aria-labelledby="use-cases-heading"
        >
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-14 lg:grid-cols-2 lg:items-start">
              <div>
                <h2
                  id="use-cases-heading"
                  className="mb-5 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl"
                >
                  Designed for growing teams and repeat orders
                </h2>
                <p className="max-w-md text-base text-neutral-600 leading-relaxed">
                  Our bulk workwear service is ideal for businesses looking for a more reliable way to manage branded uniforms across teams, departments or locations.
                </p>
              </div>
              <ul className="space-y-4">
                {USE_CASES.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-neutral-900">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-base font-medium text-neutral-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. B2B TRUST SECTION */}
        <section className="border-t border-neutral-200 bg-neutral-50 py-10 md:py-12">
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
              {B2B_TRUST_ITEMS.map((item) => (
                <p
                  key={item}
                  className="text-center text-sm font-semibold text-neutral-800 md:text-base"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FINAL CTA SECTION */}
        <section className="bg-neutral-900 px-4 py-20 md:px-6 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-5 text-2xl font-bold uppercase tracking-wide text-white md:text-3xl lg:text-4xl">
              Need Branded Workwear for a Larger Team?
            </h2>
            <p className="mb-10 text-base text-neutral-300 md:text-lg">
              Speak to us about pricing, garment options and the best setup for your order.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
              >
                Get a Quote
              </Link>
              <a
                href="tel:08000122602"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-neutral-900"
              >
                Call 0800 012 2602
              </a>
            </div>
          </div>
        </section>

        {/* SEO content block */}
        <section className="border-t border-neutral-300 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1600px] px-4 md:px-6">
            <div className="mx-auto max-w-2xl">
              <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl lg:text-4xl">
                Bulk Workwear and Corporate Uniform Solutions
              </h2>
              <div className="space-y-5">
                <p className="text-base text-neutral-600 leading-relaxed">
                  Workwear&Print specialises in bulk workwear orders for businesses with 100 or more wearers. Whether you need branded polo shirts, t-shirts, hi-vis clothing, work trousers or healthcare uniforms, we offer volume pricing, custom embroidery and printing, and flexible fulfilment options.
                </p>
                <p className="text-base text-neutral-600 leading-relaxed">
                  Our on-demand production model means no minimum order—from a single jacket for a new starter to thousands of garments for events or large teams. We dispatch direct to wearers or multiple sites, and we can provide dedicated portals for regular uniform management.
                </p>
                <p className="text-base text-neutral-600 leading-relaxed">
                  Contact us for a custom quote and dedicated support for your bulk workwear requirements.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer variant="bulk" />
    </>
  );
}
