import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Print Services",
  description:
    "Screen printing, logo colour changes, print methods and inside printed labels. Professional garment printing for custom workwear and branded apparel.",
};

export default function PrintServicesPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Print <span className="text-amber-400">Services</span>
            </h1>
            <p className="text-lg text-neutral-300">
              Screen printing, logo colour changes, print methods and inside
              printed labels.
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
            <span className="text-neutral-900">Print Services</span>
          </nav>

          <div className="space-y-12">
            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can I Change the Colour of My Logo?
              </h2>
              <p className="mb-3 text-neutral-600">
                Logo colours cannot currently be edited directly through the
                website during the design process.
              </p>
              <p className="mb-3 text-neutral-600">
                If you need a simple adjustment, such as changing the colour of
                your logo, our artwork team can usually help after the order has
                been placed. In many cases, this type of amendment can be done at
                no extra cost.
              </p>
              <p className="text-neutral-600">
                To request a colour change, please leave clear instructions in
                the notes section for our design team at the final stage of the
                customisation process. If possible, include the exact RGB colour
                reference so we can match the colour as accurately as possible.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                What Is Screen Printing?
              </h2>
              <p className="mb-3 text-neutral-600">
                Screen printing is a traditional and highly effective printing
                method, particularly suitable for larger quantity orders. It is
                often used for bulk runs where a durable, vibrant and consistent
                finish is required.
              </p>
              <p className="mb-4 text-neutral-600">
                This method applies ink to the garment through a prepared
                screen, creating a clean and professional result that works
                especially well for bold logos and larger designs.
              </p>
              <h3 className="mb-2 text-lg font-semibold text-neutral-900">
                Technical Overview
              </h3>
              <p className="mb-3 text-neutral-600">
                To produce a screen print, the artwork is first separated into
                individual colours using professional design software. Each
                colour in the design requires its own screen.
              </p>
              <p className="mb-3 text-neutral-600">
                These screens are created using a fine mesh coated with
                light-sensitive chemicals. Once exposed and processed, the
                correct areas remain open so ink can pass through onto the
                garment. The print can be applied directly to the fabric or, in
                some cases, onto transfer material before being heat pressed onto
                the garment.
              </p>
              <p className="mb-3 text-neutral-600">
                When printed directly, each colour is applied in sequence,
                either manually or by machine, until the full design is complete.
              </p>
              <p className="text-neutral-600">
                Screen printing is ideal for larger designs and high-volume
                production, offering a smooth, durable and high-quality finish.
                It also allows accurate Pantone colour matching where required.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can I Choose My Preferred Print Method?
              </h2>
              <p className="mb-3 text-neutral-600">
                Our artwork and production teams will select the most suitable
                print method for your order based on your design, garment type
                and the best possible final result.
              </p>
              <p className="text-neutral-600">
                If you have a specific preference for how your garments should be
                printed, you can add this request in the order notes during the
                customisation process. We will always review it and do our best
                to accommodate it where possible.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                What Print Methods Do You Offer?
              </h2>
              <p className="mb-3 text-neutral-600">
                We use a range of professional print methods to suit different
                garment types, logo styles and order requirements. The most
                appropriate method is chosen by our experienced team based on the
                artwork you upload and the products you select.
              </p>
              <p className="mb-3 text-neutral-600">
                In some cases, the garment colour may also influence the printing
                method used. For example, certain processes are better suited to
                full colour artwork, while others are more suitable for
                specialist finishes such as metallic or neon colours.
              </p>
              <p className="text-neutral-600">
                If you require a particular print method for your order, please
                contact our team before placing it and we will advise on the best
                option.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Inside Printed Labels
              </h2>
              <p className="mb-3 text-neutral-600">
                Selected garments can be customised with an inside neck printed
                label, giving you an additional branding option for your
                clothing.
              </p>
              <p className="mb-4 text-neutral-600">
                While we are unable to remove the original manufacturer label,
                inside printed labels are a great way to add your own brand
                identity to the garment.
              </p>
              <p className="mb-2 text-neutral-600">Important details:</p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>Printed in the inside back neck area</li>
                <li>Maximum print width: 12 cm</li>
                <li>Single colour print only</li>
                <li>Cost: £2.00 per print</li>
              </ul>
              <p className="text-neutral-600">
                You can add your inside label design during the garment
                personalisation process at the preview stage.
              </p>
            </section>
          </div>

          {/* CTA */}
          <section className="mt-16 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
              Need more help?
            </h2>
            <p className="mb-6 text-neutral-600">
              Contact our team for questions about print methods or your order.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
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
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
