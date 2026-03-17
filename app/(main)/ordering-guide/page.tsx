import Link from "next/link";
import Footer from "components/layout/footer";
import {
  ShoppingBagIcon,
  SparklesIcon,
  Squares2X2Icon,
  Cog6ToothIcon,
  CreditCardIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

export const metadata = {
  title: "How to Order",
  description:
    "Step-by-step guide to ordering customised clothing. Select items, customise with embroidery or print, assign positions, and checkout.",
};

export default function OrderingGuidePage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              How to <span className="text-amber-400">Order</span>
            </h1>
            <p className="text-lg text-neutral-300">
              A simple step-by-step guide to ordering your customised clothing.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <Link href="/help" className="hover:text-neutral-700">
              Help
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">How to Order</span>
          </nav>

          <h2 className="mb-16 text-4xl font-bold uppercase tracking-tight text-neutral-900 md:text-5xl">
            How to Order
          </h2>

          {/* Step 1 */}
          <section
            id="step-1"
            className="scroll-mt-24 border-b border-neutral-200 pb-12"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <ShoppingBagIcon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Step 1 – Select your items
              </h2>
            </div>
            <p className="text-neutral-600">
              Choose from our wide range of T-Shirts, Polo Shirts, Sweatshirts
              and other items. Click on your chosen item to open the product
              page, select the size and colour you require and then click the
              add to basket button. Repeat for all the items of customised
              clothing you require.
            </p>
          </section>

          {/* Step 2 */}
          <section
            id="step-2"
            className="scroll-mt-24 border-b border-neutral-200 py-12"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <SparklesIcon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Step 2 – Customise your items
              </h2>
            </div>
            <p className="text-neutral-600">
              After you have added all the items you require to your basket,
              click the large &quot;Click here to customise your products&quot;
              button. You will then be taken to the customisation system.
            </p>
          </section>

          {/* Step 2.1 */}
          <section
            id="step-2-1"
            className="scroll-mt-24 border-b border-neutral-200 py-12"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <Squares2X2Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Step 2.1 – Create and choose your customisations
              </h2>
            </div>
            <p className="mb-4 text-neutral-600">
              You can select up to 3 customisations (6 on request) to attach to
              your items. If you only require 1 customisation, just select one
              customisation. If you need to create a new customisation, simply
              click the large &quot;Create or Upload a new customisation&quot;
              button and follow the instructions to create either embroidered
              text, an embroidered logo, printed text or a printed logo. Once
              you have selected your required customisations, click the green
              button to proceed.
            </p>
          </section>

          {/* Step 2.2 */}
          <section
            id="step-2-2"
            className="scroll-mt-24 border-b border-neutral-200 py-12"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <Cog6ToothIcon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Step 2.2 – Assign customisation positions and preview
              </h2>
            </div>
            <p className="mb-4 text-neutral-600">
              Your items will now be shown in a table. Attach your
              customisations to each item using the positions drop downs. You
              must attach at least one customisation to each item to proceed. If
              you wish to preview how your item will look, first choose your
              positions, then click the &quot;Preview&quot; link next to any of
              your items. Once you have assigned all required positions, click
              the green button.
            </p>
          </section>

          {/* Step 2.3 */}
          <section
            id="step-2-3"
            className="scroll-mt-24 border-b border-neutral-200 py-12"
          >
            <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
              Step 2.3 – Additional order options
            </h2>
            <p className="mb-4 text-neutral-600">
              Several additional options can be applied to your order at this
              point:
            </p>
            <ul className="mb-4 list-disc space-y-2 pl-6 text-neutral-600">
              <li>Individual printed names and numbers</li>
              <li>Inside back printed labels</li>
              <li>Individual product bags</li>
              <li>Gift options</li>
            </ul>
            <p className="text-neutral-600">
              More information is available about these options during the
              order process.
            </p>
          </section>

          {/* Step 3 */}
          <section
            id="step-3"
            className="scroll-mt-24 border-b border-neutral-200 py-12"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <CreditCardIcon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Step 3 – Checkout
              </h2>
            </div>
            <p className="text-neutral-600">
              Follow the simple checkout process to complete your order. First
              select your delivery address, then select your billing address and
              enter your payment details. Finally click the &quot;Confirm
              Order&quot; button to complete your order. A success page will be
              displayed detailing your order and also allow you to print off a
              printable version of your order. We will also send you email
              confirmation.
            </p>
          </section>

          {/* Any questions? */}
          <section id="questions" className="scroll-mt-24 py-12">
            <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-600">
                <QuestionMarkCircleIcon
                  className="h-8 w-8"
                  strokeWidth={1.5}
                />
              </span>
              <h2 className="text-xl font-bold uppercase tracking-wide text-neutral-900">
                Any questions?
              </h2>
              <p className="max-w-md text-neutral-600">
                We hope you find ordering from Clothes2order as simple as
                possible, however if you have any questions whatsoever, please
                don&apos;t hesitate to contact our friendly UK based support
                team.
              </p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
              >
                Contact us
                <svg
                  className="h-5 w-5"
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
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
