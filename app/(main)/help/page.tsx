import { HelpSearch } from "components/help/help-search";
import Footer from "components/layout/footer";
import Link from "next/link";

export const metadata = {
  title: "Help Centre",
  description:
    "Find answers to common questions about ordering, delivery, artwork, pricing, and more.",
};

const HELP_CATEGORIES = [
  {
    title: "Contact Us",
    href: "/contact",
    description: "Get in touch with our team",
  },
  {
    title: "Payment",
    href: "/help/payment",
    description: "Secure payment options",
  },
  {
    title: "Artwork Help",
    href: "/artwork-guidelines",
    description: "File formats and guidelines",
  },
  {
    title: "Print Services",
    href: "/print-services",
    description: "Screen printing and DTG",
  },
  {
    title: "Returns and Refunds",
    href: "/delivery#returns",
    description: "Returns policy and process",
  },
  {
    title: "Preview",
    href: "/help/preview",
    description: "Logo placement and preview FAQs",
  },
  {
    title: "Your Orders",
    href: "/help/your-orders",
    description: "Track and manage orders",
  },
  {
    title: "Product and Sizing",
    href: "/size-guides",
    description: "Size guides and fit",
  },
  {
    title: "Terms & Conditions",
    href: "/help/terms",
    description: "Terms of service",
  },
  {
    title: "Deliveries",
    href: "/delivery",
    description: "Shipping options and times",
  },
  {
    title: "Embroidery Services",
    href: "/embroidery-services",
    description: "Custom embroidery options",
  },
  {
    title: "Ordering",
    href: "/ordering-guide",
    description: "How to place an order",
  },
  {
    title: "Order Process",
    href: "/order-process",
    description: "From order to delivery",
  },
] as const;

export default function HelpPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero banner with search */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-6 text-center text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              Hello. How can we help you?
            </h1>
            <HelpSearch
              placeholder="Search for answers"
              categories={HELP_CATEGORIES}
            />
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          {/* Breadcrumb */}
          <nav
            className="mb-8 text-sm text-neutral-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">Help</span>
          </nav>

          {/* Categories grid - 3 columns */}
          <div
            id="help-categories"
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {HELP_CATEGORIES.map((item) => {
              const { title, href, description } = item;
              const anchorId =
                "anchorId" in item
                  ? (item as { anchorId: string }).anchorId
                  : undefined;
              const slug = title
                .toLowerCase()
                .replace(/&/g, "and")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
              const id = anchorId ?? `help-${slug}`;
              return (
                <article
                  key={title}
                  id={id}
                  data-category={title.toLowerCase()}
                  className="scroll-mt-24 group flex flex-col rounded-xl border border-neutral-200 bg-white p-6 transition-shadow hover:border-amber-200 hover:shadow-md"
                >
                  <h2 className="mb-2 text-lg font-bold uppercase tracking-wide text-neutral-900">
                    {title}
                  </h2>
                  <p className="mb-4 text-sm text-neutral-600">{description}</p>
                  <Link
                    href={href}
                    className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-amber-600 transition-colors hover:text-amber-500"
                  >
                    See more
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </article>
              );
            })}
          </div>

          {/* Quick links CTA */}
          <section className="mt-16 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
              Need to speak to someone?
            </h2>
            <p className="mb-6 text-neutral-600">
              Our team is here to help. Call us or send a message.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="tel:08083048300"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
              >
                0808 304 8300
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-neutral-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                Contact us
              </Link>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
