import Image from "next/image";
import Footer from "components/layout/footer";
import { ContactForm } from "components/contact/contact-form";

const HERO_IMAGE_ALT =
  "Workwear and print production facility: design team reviewing custom embroidered polo shirt with APEX CONSTRUCTION logo on computer screen, embroidery machines and branded apparel in background.";

const POSITIONS_IMAGE_ALT =
  "Industrial multi-needle embroidery machine stitching custom logo onto navy blue workwear. Professional logo embroidery on chest position, branded apparel and corporate clothing production.";

const ARTWORK_QUALITY_IMAGE_ALT =
  "Graphic designer creating custom logo artwork for workwear. Brother embroidery machines, branded polo shirts, hoodies and hi-vis jackets. High-quality artwork preparation for embroidery and print production.";

const IMAGE_TRANSPARENCY_ALT =
  "Logo design with transparent background on computer screen. Custom branded polo shirts, caps and hi-vis vests. PNG, EPS, SVG transparent files for seamless garment embroidery and print.";

const PRINTING_EMBROIDERY_LIMITATIONS_ALT =
  "Embroidered logo on hoodie vs printed logo on polo shirt. Industrial embroidery machine and screen printing press. Custom workwear quality control – embroidery and print limitations for branded apparel.";

export const metadata = {
  title: "Artwork Guidelines",
  description:
    "Artwork guidelines for custom embroidery and garment printing. File formats, transparency, 300 DPI. Printing and embroidery limitations, gradients, intricate designs. Branded workwear and corporate clothing.",
  openGraph: {
    images: [
      {
        url: "/artwork/hero.png",
        alt: HERO_IMAGE_ALT,
      },
    ],
  },
};

function ImagePlaceholder({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`flex aspect-[4/3] items-center justify-center rounded-lg bg-neutral-200 text-neutral-500 ${className ?? ""}`}
      aria-hidden
    >
      <span className="text-sm">{label ?? "Obrázek"}</span>
    </div>
  );
}

export default function ArtworkGuidelinesPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero - image fills right half edge to edge, top to bottom */}
        <div className="relative border-b border-neutral-200 bg-neutral-900 min-h-[320px] md:min-h-[420px]">
          <div className="grid min-h-[320px] grid-cols-1 md:min-h-[420px] lg:grid-cols-2 lg:min-h-[420px]">
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center md:px-6 md:py-16">
              <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
                Artwork <span className="text-amber-400">Guidelines</span>
              </h1>
              <p className="max-w-xl text-lg text-neutral-300">
                Our expert production team work with customers every day to ensure
                your artwork looks as good as possible when printed or embroidered
                on a garment. Here are some key considerations regarding artwork to
                help you when placing your order.
              </p>
            </div>
            <div className="relative min-h-[240px] w-full overflow-hidden md:min-h-[320px] lg:min-h-full">
              <Image
                src="/artwork/hero.png"
                alt={HERO_IMAGE_ALT}
                fill
                className="object-cover object-right"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          {/* Quick Fire Artwork Questions */}
          <section className="mb-16">
            <h2 className="mb-10 text-center text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
              Quick Fire Artwork Questions
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-neutral-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-neutral-900">
                  What is the Maximum Size My Logo Can Be?
                </h3>
                <p className="text-neutral-600">
                  The maximum width for print is <strong>30cm</strong>. The maximum
                  width for embroidery is <strong>25cm</strong>. The height of your
                  logo or image will automatically be scaled based on the width you
                  select.
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-neutral-900">
                  What File Types Do You Accept?
                </h3>
                <p className="mb-2 text-neutral-600">
                  The best quality artwork is usually a vectored image file, either
                  an <strong>.ai</strong>, <strong>.eps</strong>, or{" "}
                  <strong>.pdf</strong>.
                </p>
                <p className="text-neutral-600">
                  We accept: jpg, jpeg, gif, bmp, ai, eps, ps, pdf, png, psd, svg,
                  tiff, tif. Maximum file size for upload is <strong>200 MB</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-neutral-900">
                  What is Digitisation?
                </h3>
                <p className="text-neutral-600">
                  Each embroidery logo is <strong>digitally recreated</strong> so it
                  can be read by our embroidery machines and achieve an exceptional
                  level of <strong>accuracy</strong> to the original design. You will
                  always receive artwork proof for new embroidery designs.
                </p>
              </div>
            </div>
          </section>

          {/* Positions We Can Print and Embroider */}
          <section className="mb-16">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
                  Positions We Can Print and Embroider
                </h2>
                <p className="text-neutral-600">
                  We offer custom embroidery and garment printing in a wide range of
                  positions. Available placement depends on your chosen apparel – from
                  left or right chest, full width across the front, sleeves, back, and
                  collars to caps and pockets. Our industrial embroidery machines
                  handle branded workwear, corporate clothing, and personalised
                  uniforms. Need a specific position? Contact our team before ordering.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/artwork/positions-embroidery.png"
                  alt={POSITIONS_IMAGE_ALT}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </section>

          {/* Artwork Quality */}
          <section className="mb-16">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="order-2 lg:order-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src="/artwork/artwork-quality.png"
                    alt={ARTWORK_QUALITY_IMAGE_ALT}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
                  Artwork Quality
                </h2>
                <p className="text-neutral-600">
                  Upload the best quality version of your logo for optimal results.
                  We recommend <strong>300 DPI</strong> or higher for crisp
                  embroidery and print. Our designers review every order – unlike
                  other suppliers, we won&apos;t produce garments with poor logo
                  quality. Low-resolution files? We&apos;ll contact you to find a
                  solution. From vector files to finished branded workwear, we ensure
                  your artwork translates perfectly onto custom apparel.
                </p>
              </div>
            </div>
          </section>

          {/* Image Transparency */}
          <section className="mb-16">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
                  Image Transparency
                </h2>
                <p className="text-neutral-600">
                  Don&apos;t worry about backgrounds – we typically remove them
                  during production. For transparent sections in your design, we
                  recommend using file formats that support transparency such as{" "}
                  <strong>PNG</strong>, <strong>EPS</strong>, or <strong>SVG</strong>
                  . This ensures your logo or image integrates seamlessly with the
                  garment.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/artwork/image-transparency.png"
                  alt={IMAGE_TRANSPARENCY_ALT}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </section>

          {/* Printing and Embroidery Limitations */}
          <section className="mb-16">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className="order-2 lg:order-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src="/artwork/printing-embroidery-limitations.png"
                    alt={PRINTING_EMBROIDERY_LIMITATIONS_ALT}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
                  Printing and Embroidery Limitations
                </h2>
                <p className="text-neutral-600">
                  Depending on the type of customisation you choose, there may be
                  some limitations. Gradients and very intricate designs can be
                  challenging for embroidery. Our team works to adjust designs where
                  needed to ensure quality embroidery results. If you have concerns
                  about your artwork, please contact us before placing your order.
                </p>
              </div>
            </div>
          </section>

          {/* Further Help */}
          <section id="further-help" className="scroll-mt-24">
            <div className="rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 md:p-12">
              <h2 className="mb-4 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-3xl">
                Further Help
              </h2>
              <p className="mb-8 text-center text-neutral-600">
                If you have any questions about artwork, don&apos;t forget you can
                contact our friendly UK based customer service team at any time.
              </p>
              <div className="mx-auto max-w-2xl">
                <ContactForm compact />
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
