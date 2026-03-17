import Link from "next/link";
import Footer from "components/layout/footer";
import {
  BoltIcon,
  ClockIcon,
  TruckIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

export const metadata = {
  title: "Express Dispatch",
  description:
    "Custom branded clothing, fast. Next Day Delivery and Express Dispatch options for your customised workwear.",
};

export default function ExpressDispatchPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-neutral-700">
            Home
          </Link>
          <span className="mx-2">→</span>
          <span className="text-neutral-900">Express Dispatch</span>
        </nav>

        {/* Hero */}
        <div className="mb-16">
          <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-neutral-900 md:text-5xl">
            Custom Branded Clothing. <span className="text-amber-500">Fast.</span>
          </h1>
          <p className="text-lg text-neutral-600">
            Need your custom workwear quickly? Choose Next Day Delivery or Express
            Dispatch at checkout.
          </p>
        </div>

        {/* Service cards */}
        <div className="mb-16 grid gap-8 md:grid-cols-2">
          {/* Next Day Delivery */}
          <section
            className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8"
            aria-labelledby="next-day-heading"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <BoltIcon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <div>
                <h2
                  id="next-day-heading"
                  className="text-xl font-bold uppercase tracking-wide text-neutral-900 md:text-2xl"
                >
                  Next Day Delivery
                </h2>
                <p className="mt-0.5 text-sm font-medium text-amber-600">
                  Next Working Day | Guaranteed
                </p>
              </div>
            </div>
            <p className="text-neutral-600">
              Order selected products before 12:00pm to be eligible.
            </p>
            <Link
              href="/category/trousers"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-600 transition-colors hover:text-amber-600/80"
            >
              Browse next day items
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
          </section>

          {/* Express Dispatch */}
          <section
            className="flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8"
            aria-labelledby="express-heading"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
                <TruckIcon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <div>
                <h2
                  id="express-heading"
                  className="text-xl font-bold uppercase tracking-wide text-neutral-900 md:text-2xl"
                >
                  Express Dispatch
                </h2>
                <p className="mt-0.5 text-sm font-medium text-amber-600">
                  3 Working Days | Guaranteed
                </p>
              </div>
            </div>
            <p className="text-neutral-600">
              All items are available on the Express dispatch service and is
              available to be selected during the checkout process.
            </p>
            <Link
              href="/category/trousers"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-600 transition-colors hover:text-amber-600/80"
            >
              Shop all products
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
          </section>
        </div>

        {/* How it works */}
        <section
          className="mb-16 rounded-xl border border-neutral-200 bg-neutral-50 p-6 md:p-8"
          aria-labelledby="how-heading"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <ClockIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2
              id="how-heading"
              className="text-2xl font-bold uppercase tracking-wide text-neutral-900"
            >
              How to order
            </h2>
          </div>
          <ol className="space-y-4 text-neutral-600">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-neutral-900">
                1
              </span>
              <span>
                Add items to your basket. For Next Day, ensure all items show the
                express icon.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-neutral-900">
                2
              </span>
              <span>
                Customise your items using our easy to use customisation tool.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-neutral-900">
                3
              </span>
              <span>
                Select Next Day or Express dispatch during the checkout process.
              </span>
            </li>
          </ol>
        </section>

        {/* Detailed comparison */}
        <section
          className="mb-16 overflow-x-auto rounded-lg border border-neutral-200"
          aria-labelledby="comparison-heading"
        >
          <h2
            id="comparison-heading"
            className="sr-only"
          >
            Next Day vs Express Dispatch comparison
          </h2>
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="w-1/2 px-4 py-3 font-bold uppercase tracking-wide text-neutral-900">
                  Next Day Dispatch
                </th>
                <th className="w-1/2 px-4 py-3 font-bold uppercase tracking-wide text-neutral-900">
                  Express Dispatch
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              <tr>
                <td className="px-4 py-3 text-neutral-700">
                  Additional express charge is £4.99 per item
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  Additional express charge is £2.99 per item
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-neutral-700">
                  Next Day dispatch is only available to standard UK mainland
                  locations
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  Express dispatch is available to any location.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-neutral-700">
                  Next Day dispatch is available on orders with up to 2
                  customisations plus printed names and numbers
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  Express dispatch is available on orders with up to 3
                  customisations plus printed names and numbers
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-neutral-700">
                  Next Day orders placed before 12:00pm will be dispatched the
                  same working day.
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  Express orders, the first working day of your delivery timescale
                  only includes the date the order is placed if the order is
                  placed before 12:00pm.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-neutral-700">
                  Next Day dispatch is available on any size print customisations
                  and embroidery customisations up to 15cm.
                </td>
                <td className="px-4 py-3 text-neutral-700">
                  After dispatch, your items will be sent by next working day
                  courier service (UK mainland only, remote areas and deliveries
                  outside the UK will take longer).
                </td>
              </tr>
            </tbody>
          </table>
          <div className="border-t border-neutral-200 px-4 py-4 text-sm text-neutral-600">
            <p className="mb-2">
              If for any reason we are not able to dispatch your express order on
              time, we will refund your express charge in full.*
            </p>
            <p className="text-xs text-neutral-500">
              *An estimated delivery date will be displayed when you process your
              order. Please note, this date is dependent on you promptly
              responding to any communication from Workwear&Print, such as to
              approve an embroidery proof. Failure to do so may impact on our
              ability to meet the originally specified timeframe.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="scroll-mt-24 py-12">
          <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-600">
              <QuestionMarkCircleIcon className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <h2 className="text-xl font-bold uppercase tracking-wide text-neutral-900">
              Need help?
            </h2>
            <p className="max-w-md text-neutral-600">
              If you have any questions about Express Dispatch or Next Day
              Delivery, contact our friendly UK based support team.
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
      <Footer />
    </>
  );
}
