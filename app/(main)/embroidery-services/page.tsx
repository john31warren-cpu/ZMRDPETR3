import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Embroidery Services",
  description:
    "Embroidery fonts, personalised names and numbers, backing, stitch counts and proofs. Professional embroidery for custom workwear and branded apparel.",
};

export default function EmbroideryServicesPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Embroidery <span className="text-amber-400">Services</span>
            </h1>
            <p className="text-lg text-neutral-300">
              Fonts, personalised names and numbers, backing, stitch counts and
              proofs.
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
            <span className="text-neutral-900">Embroidery Services</span>
          </nav>

          <div className="space-y-12">
            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Which fonts can I use for embroidered text?
              </h2>
              <p className="mb-3 text-neutral-600">
                We offer a selection of fonts that are suitable for embroidery
                and designed to stitch cleanly onto garments. If the font you
                want is not available in our standard options, you can still use
                it by converting your text into an image or artwork file and
                uploading it as part of your design.
              </p>
              <figure className="mt-6">
                <img
                  src="/embroidery-fonts.png"
                  alt="Sample of embroidery fonts: Bodoni, Blacklight, Block2, Castle, College, Copperplate, Garamond, Hobo, Script2 and Verdana with uppercase, lowercase and number examples"
                  className="w-full rounded-lg border border-neutral-200"
                />
              </figure>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can you embroider individual names and numbers?
              </h2>
              <p className="mb-3 text-neutral-600">
                At the moment, we do not offer individually embroidered names or
                numbers on separate garments within the same order.
              </p>
              <p className="text-neutral-600">
                If you need each item personalised differently, we can usually
                provide printed names and numbers instead, depending on the
                garment and design requirements.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Why is there a white layer behind my embroidery?
              </h2>
              <p className="mb-3 text-neutral-600">
                The white layer you may see on the inside of the garment is
                called embroidery backing. This is a normal and important part of
                the embroidery process.
              </p>
              <p className="mb-3 text-neutral-600">
                It helps support the fabric while the design is stitched,
                protects the garment from strain during production and keeps the
                embroidery secure once applied. The stitching passes through the
                garment and the backing helps hold the threads in place on the
                reverse side.
              </p>
              <p className="mb-3 text-neutral-600">
                Over time, some of the backing may soften or begin to wear away
                after repeated washing, but this does not affect the embroidered
                logo itself, as the design is stitched directly into the fabric.
              </p>
              <p className="text-neutral-600">
                The backing is normally trimmed to match the size of the
                embroidery area.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                What does high stitch count mean?
              </h2>
              <p className="mb-3 text-neutral-600">
                Some embroidered logos contain a very large number of stitches,
                especially if the design is wide, heavily filled or highly
                detailed. In these cases, additional production time and
                material may be required, which can lead to an extra high stitch
                count charge.
              </p>
              <p className="text-neutral-600">
                We will always let you know if your design falls into this
                category before proceeding.
              </p>
              <p className="mt-3 text-neutral-600">
                Most embroidered logos are relatively straightforward and do not
                require any additional surcharge. In many cases, logos are well
                below this threshold.
              </p>
            </section>

            <section className="border-b border-neutral-200 pb-12">
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                When does a high stitch count surcharge apply?
              </h2>
              <h3 className="mb-2 text-lg font-semibold text-neutral-900">
                Over 25,000 stitches
              </h3>
              <p className="mb-4 text-neutral-600">
                Designs over 25,000 stitches or wider than 15 cm are usually
                classed as high stitch count embroidery. These take longer to
                produce and require more thread and machine time than standard
                logos.
              </p>
              <h3 className="mb-2 text-lg font-semibold text-neutral-900">
                Over 50,000 stitches
              </h3>
              <p className="mb-3 text-neutral-600">
                Designs above 50,000 stitches are considered large or complex
                embroidery applications and may require an additional surcharge
                beyond the standard embroidery setup.
              </p>
              <p className="text-neutral-600">
                These designs are more demanding to produce to a high standard
                and may also affect garment comfort if the embroidery area is
                too dense.
              </p>
              <p className="mt-3 text-neutral-600">
                Where applicable, an extra charge may apply to reflect the
                increased time and production cost involved.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Will I receive an embroidery proof before production?
              </h2>
              <p className="mb-3 text-neutral-600">
                Yes. If this is the first time you are ordering a particular
                logo for embroidery, we can provide an embroidery proof before
                production begins.
              </p>
              <p className="mb-3 text-neutral-600">
                This allows you to review the setup and make sure you are happy
                with how the design will be interpreted for stitching. If
                changes are needed, our artwork team can work with you to refine
                the design before it goes into production.
              </p>
              <p className="text-neutral-600">
                If you need help with an embroidery proof or have any questions
                about your logo, you can contact our team on{" "}
                <a
                  href="tel:08000122602"
                  className="font-medium text-amber-600 hover:text-amber-500"
                >
                  08000122602
                </a>{" "}
                during our normal business hours.
              </p>
            </section>
          </div>

          {/* CTA */}
          <section className="mt-16 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
            <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
              Need more help?
            </h2>
            <p className="mb-6 text-neutral-600">
              Contact our team for questions about embroidery or your order.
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
