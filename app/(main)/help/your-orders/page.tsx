import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Your Orders – Print Sizes, Order Status & FAQs",
  description:
    "Print size guidelines, how to check order status, creases in garments, and changing or cancelling orders.",
};

export default function YourOrdersHelpPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Your Orders
            </h1>
            <p className="text-lg text-neutral-300">
              Print size guidelines, order tracking, and answers to common
              questions about your order.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
          {/* Breadcrumb */}
          <nav
            className="mb-8 text-sm text-neutral-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <Link href="/help" className="hover:text-neutral-700">
              Help
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">Your Orders</span>
          </nav>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Print Size Guidelines and Recommendations
              </h2>
              <p className="mb-4 text-neutral-600">
                The largest available print area is 30 cm wide by 40 cm high.
              </p>
              <p className="mb-6 text-neutral-600">
                Print sizes are normally set according to the width of the
                design, with the height scaling automatically to keep the
                artwork in proportion.
              </p>

              <h3 className="mb-4 text-lg font-semibold text-neutral-900">
                General size guide
              </h3>
              <div className="mb-6 overflow-x-auto">
                <table className="min-w-full border border-neutral-200">
                  <thead>
                    <tr className="bg-neutral-50">
                      <th className="border-b border-neutral-200 px-4 py-3 text-left text-sm font-semibold text-neutral-900">
                        Position
                      </th>
                      <th className="border-b border-neutral-200 px-4 py-3 text-left text-sm font-semibold text-neutral-900">
                        Recommended width
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-neutral-600">
                    <tr className="border-b border-neutral-200">
                      <td className="px-4 py-3">
                        Left Chest / Right Chest / Bottom Left / Bottom Right
                      </td>
                      <td className="px-4 py-3">8–12 cm</td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="px-4 py-3">Centre Chest / Centre Back</td>
                      <td className="px-4 py-3">20–30 cm</td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="px-4 py-3">Left Sleeve / Right Sleeve</td>
                      <td className="px-4 py-3">8–10 cm</td>
                    </tr>
                    <tr className="border-b border-neutral-200">
                      <td className="px-4 py-3">
                        Top Chest / Top Back / Bottom Back
                      </td>
                      <td className="px-4 py-3">15–30 cm</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-neutral-600">
                These measurements should be used as a general guide only. The
                most suitable print size will always depend on the layout and
                detail of your artwork. For example, logos with small text or
                intricate elements may need to be printed larger to ensure
                everything remains clear and readable.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                How Can I Check the Status of My Order?
              </h2>
              <p className="mb-4 text-neutral-600">
                You can view the progress of your order by signing into your
                account.
              </p>
              <p className="mb-4 text-neutral-600">
                To track your order:
              </p>
              <ol className="mb-4 list-inside list-decimal space-y-2 text-neutral-600">
                <li>Log into your account through the website</li>
                <li>Open the My Account section</li>
                <li>Go to Order History</li>
                <li>Select the relevant order number</li>
                <li>View the current order status and production progress</li>
              </ol>
              <p className="mb-4 text-neutral-600">
                This will allow you to see the latest update on your order at
                each stage.
              </p>
              <Link
                href="/profile/orders"
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 transition-colors hover:text-amber-500"
              >
                View Order History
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

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Why Do My Garments Have Creases?
              </h2>
              <p className="mb-4 text-neutral-600">
                Because garments are packed carefully for shipping and
                transported by courier, some items may arrive with light creasing
                from being folded during transit.
              </p>
              <p className="text-neutral-600">
                We always aim to send your order in the best possible condition,
                but slight creases can sometimes occur as a result of packaging
                and delivery. In most cases, these will naturally reduce once the
                garments are unpacked or lightly pressed if appropriate for the
                fabric.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can I Change or Cancel My Order?
              </h2>
              <p className="mb-4 text-neutral-600">
                We always try to help where possible, but because many orders
                move into production very quickly, changes or cancellations
                cannot always be guaranteed once an order has been placed.
              </p>
              <p className="mb-4 text-neutral-600">
                As soon as your order is submitted, work may begin on artwork
                preparation, material allocation or production planning. For
                this reason, it is important to contact our customer support
                team as quickly as possible if you need to make any changes.
              </p>
              <p className="mb-4 text-neutral-600">
                Where possible, we will do our best to accommodate reasonable
                amendment or cancellation requests.
              </p>
              <p className="text-neutral-600">
                Please note that if work has already started on your order,
                charges may still apply to cover costs already incurred. These
                may include artwork setup, material ordering, restocking fees or
                other production-related costs.
              </p>
            </section>
          </div>

          {/* Back to help */}
          <div className="mt-16 border-t border-neutral-200 pt-8">
            <Link
              href="/help"
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 transition-colors hover:text-amber-500"
            >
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
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              Back to Help Centre
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
