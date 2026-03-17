import Image from "next/image";
import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Preview – Logo Placement & FAQs",
  description:
    "Logo placement options, online preview accuracy, white logo appearance, and design adjustments. FAQ about customisation preview on garments.",
};

export default function PreviewHelpPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Preview
            </h1>
            <p className="text-lg text-neutral-300">
              Logo placement and preview FAQs – understand how the online
              customisation preview works and what to expect.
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
            <span className="text-neutral-900">Preview</span>
          </nav>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can I Change the Position of My Logo?
              </h2>
              <p className="mb-4 text-neutral-600">
                Each garment on our website comes with a selection of standard
                branding positions that are available for that specific product.
                These positions are fixed within the customisation system and
                cannot usually be manually moved outside the options provided.
              </p>
              <p className="mb-6 text-neutral-600">
                If you would like to choose a different available position, you
                can do this during the personalisation process by selecting one
                of the placement options shown for the garment.
              </p>
              <Image
                src="/artwork/branding-positions.png"
                alt="Standard branding positions for garments: Front (Centre Chest, Right Chest, Left Chest, etc.), Back (Top Back, Bottom Back, Shoulder Blades), Left (Left Sleeve, Front of Bag), Right (Right Sleeve, Rear of Bag)"
                width={800}
                height={600}
                className="max-w-full rounded-lg border border-neutral-200"
              />
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Will My Garments Look Exactly Like the Online Preview?
              </h2>
              <p className="mb-4 text-neutral-600">
                The online preview is intended as a visual guide only and may
                not show an exact final representation of the finished product.
              </p>
              <p className="text-neutral-600">
                Once your order is placed, it is reviewed by our artwork team to
                make sure the branding is suitable for the garment and production
                method selected. If we identify anything that may affect the
                final result, we will contact you before production where needed.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Why Does My White Logo Look Like an Outline in the Preview?
              </h2>
              <p className="mb-4 text-neutral-600">
                Sometimes white or very light artwork may appear differently in
                the online preview, especially when shown against certain garment
                colours. This is simply a limitation of the preview tool and does
                not necessarily reflect how the finished garment will look.
              </p>
              <p className="text-neutral-600">
                Your original artwork file is always received by our team and
                checked during order review. If there are any issues with how the
                design is expected to print or embroider, we will let you know.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Why Does the Preview Image Look Different from the Product
                Photo?
              </h2>
              <p className="mb-4 text-neutral-600">
                The product image shown on the product page is used to show the
                actual garment style, fit and colour. The online preview,
                however, is a simplified digital mock-up used to give a general
                impression of where your design will appear.
              </p>
              <p className="text-neutral-600">
                Because we offer a large and regularly updated range of
                clothing, the preview image may not always match the exact
                product photography in every detail. The garment you receive will
                still be based on the product you selected on the product page.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Can I Adjust My Design If the Preview Doesn&apos;t Look Right?
              </h2>
              <p className="mb-4 text-neutral-600">
                If your design looks slightly off in the preview, this is often
                caused by the software used to generate the visual mock-up
                rather than the final production setup.
              </p>
              <p className="mb-4 text-neutral-600">
                Our production team reviews all orders before printing or
                embroidery to make sure the design is suitable for the garment
                and selected branding position.
              </p>
              <p className="mb-4 text-neutral-600">
                If you need to change to another available position before
                placing your order, you can usually do this by clicking Edit
                within your customisation setup and selecting a different
                placement option.
              </p>
              <p className="text-neutral-600">
                Please note that we cannot normally accept highly specific
                instructions for manually shifting the logo outside the standard
                positions available for that garment.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Need Help Checking Logo Placement?
              </h2>
              <p className="text-neutral-600">
                If you are unsure whether the selected branding position is
                right for your garment, our team can help review it before
                production. The online preview is a helpful guide, but every
                order is still checked by experienced staff to help ensure the
                final result looks clean, balanced and professional.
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
