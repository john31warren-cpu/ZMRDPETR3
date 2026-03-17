import Link from "next/link";
import LogoSquare from "components/logo-square";
import {
  TruckIcon,
  PhoneIcon,
  CreditCardIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";

const { COMPANY_NAME, SITE_NAME } = process.env;

const SERVICE_GUARANTEES = [
  { icon: TruckIcon, text: "Fast & Reliable UK Delivery" },
  { icon: PhoneIcon, text: "Customer Support 24/7" },
  { icon: CreditCardIcon, text: "100% Secure Payment" },
  { icon: ArrowPathIcon, text: "Money Back Guarantee" },
] as const;

const B2B_TRUST_ITEMS = [
  "Volume Pricing Available",
  "Dedicated Bulk Support",
  "Multi-Site Fulfilment",
  "Reliable UK Delivery",
] as const;

const CUSTOMER_SERVICE_LINKS = [
  { label: "Delivery and Returns", href: "/delivery" },
  { label: "Express Dispatch", href: "/express-dispatch" },
  { label: "Help", href: "/help" },
  { label: "Terms & Conditions", href: "/help/terms" },
] as const;

const GUIDES_LINKS = [
  { label: "Full Ordering Guide", href: "/ordering-guide" },
  { label: "Product Size Guides", href: "/size-guides" },
  { label: "Artwork Guidelines", href: "/artwork-guidelines" },
  { label: "Order Process", href: "/order-process" },
] as const;

type FooterProps = {
  variant?: "default" | "bulk";
};

export default async function Footer({ variant = "default" }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : "");
  const copyrightName = COMPANY_NAME || SITE_NAME || "";
  const isBulk = variant === "bulk";
  const phoneNumber = isBulk ? "0800 012 2602" : "0808 304 8300";

  return (
    <footer className="bg-black text-white">
      {/* Service guarantees / B2B trust - white strip */}
      <div className="border-b border-neutral-700 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-4 md:gap-16">
          {isBulk ? (
            B2B_TRUST_ITEMS.map((text) => (
              <div key={text} className="flex flex-col items-center text-center">
                <span className="text-sm font-semibold text-neutral-800">
                  {text}
                </span>
              </div>
            ))
          ) : (
            SERVICE_GUARANTEES.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-neutral-900 text-neutral-900">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <span className="text-sm font-medium text-neutral-800">{text}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CTA banner */}
      <div className="border-b border-neutral-800 bg-black px-4 py-8 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-lg font-semibold text-white md:text-left">
            Need help?{" "}
            <span className="text-amber-400">{phoneNumber}</span>
            {!isBulk && " (Mon-Fri, 8am - 6pm)"}
          </p>
          <Link
            href="/help"
            className="shrink-0 rounded-lg border-2 border-white bg-transparent px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            Check out our guides →
          </Link>
        </div>
      </div>

      {/* Main footer - CUSTOMER SERVICE + GUIDES */}
      <div className="border-b border-neutral-700 bg-black px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-amber-400">
              Customer Service
            </h3>
            <ul className="space-y-2">
              {CUSTOMER_SERVICE_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-amber-400">
              Guides
            </h3>
            <ul className="space-y-2">
              {GUIDES_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-4 py-6 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <LogoSquare size="sm" variant="dark" />
            <span className="text-sm font-bold uppercase text-white">
              {SITE_NAME}
            </span>
          </div>
          <p className="text-sm text-white/70">
            &copy; {copyrightDate} {copyrightName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
