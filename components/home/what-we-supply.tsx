import Link from "next/link";

const CATEGORIES = [
  { title: "T-shirts and polo shirts", href: "/category/t-shirts", desc: "Professional everyday workwear with custom logo printing and embroidery" },
  { title: "Hoodies and sweatshirts", href: "/category/hoodies", desc: "Durable and comfortable uniforms for teams and outdoor work" },
  { title: "Jackets and fleeces", href: "/category/jackets", desc: "Weather-resistant branded outerwear for professional environments" },
  { title: "Work trousers and shorts", href: "/category/trousers", desc: "Heavy-duty workwear designed for trades and industrial use" },
  { title: "Caps and beanies", href: "/category/caps-and-hats", desc: "Custom embroidered accessories to complete your branded uniform" },
  { title: "Hi-vis and safetywear", href: "/category/hi-vis", desc: "Certified high visibility clothing with professional logo branding" },
] as const;

export function WhatWeSupply() {
  return (
    <section
      className="w-full bg-white px-4 py-16 md:px-6 md:py-20"
      aria-labelledby="what-we-supply-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="what-we-supply-heading"
          className="mb-8 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:mb-12 md:text-3xl"
        >
          Custom <span className="text-amber-500">Branded Workwear</span> We Supply
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-neutral-600">
          High quality workwear professionally printed or embroidered with your company logo.
        </p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map(({ title, href, desc }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-amber-400 hover:shadow-lg"
            >
              <span className="font-bold uppercase tracking-wide text-neutral-900">{title}</span>
              <span className="mt-2 text-sm text-neutral-600">{desc}</span>
            </Link>
          </li>
        ))}
        </ul>
      </div>
    </section>
  );
}
