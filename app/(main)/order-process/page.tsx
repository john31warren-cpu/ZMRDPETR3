import Link from "next/link";
import Footer from "components/layout/footer";
import { QuestionMarkCircleIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Order Process FAQs",
  description:
    "Answers to common questions about our online order process. Blank items, customisation positions, delivery charges, repeat orders, setup fees, and more.",
};

const EMBROIDERY_FONTS: { name: string; fontFamily: string }[] = [
  { name: "Blacklight", fontFamily: "'Kaushan Script', cursive" },
  { name: "Castle", fontFamily: "'Fruktur', serif" },
  { name: "Copperplate", fontFamily: "Copperplate, 'Copperplate Gothic', serif" },
  { name: "Courgette", fontFamily: "'Courgette', cursive" },
  { name: "Garamond", fontFamily: "'EB Garamond', serif" },
  { name: "Graduate", fontFamily: "'Graduate', serif" },
  { name: "Hobo", fontFamily: "'Varela Round', sans-serif" },
  { name: "Source Sans Pro", fontFamily: "'Source Sans Pro', sans-serif" },
];

const PRINTED_FONTS: { name: string; fontFamily: string }[] = [
  { name: "ABeeZee", fontFamily: "'ABeeZee', sans-serif" },
  { name: "Abel", fontFamily: "'Abel', sans-serif" },
  { name: "Acme", fontFamily: "'Acme', sans-serif" },
  { name: "Advent Pro", fontFamily: "'Advent Pro', sans-serif" },
  { name: "Aladin", fontFamily: "'Aladin', cursive" },
  { name: "Amatic SC", fontFamily: "'Amatic SC', cursive" },
  { name: "Atomic Age", fontFamily: "'Atomic Age', cursive" },
  { name: "Averia Libre", fontFamily: "'Averia Libre', cursive" },
  { name: "Bangers", fontFamily: "'Bangers', cursive" },
  { name: "Ceviche One", fontFamily: "'Ceviche One', cursive" },
  { name: "Courgette", fontFamily: "'Courgette', cursive" },
  { name: "Creepster", fontFamily: "'Creepster', cursive" },
  { name: "Dancing Script", fontFamily: "'Dancing Script', cursive" },
  { name: "Flamenco", fontFamily: "'Flamenco', cursive" },
  { name: "Fredoka One", fontFamily: "'Fredoka One', sans-serif" },
  { name: "Fruktur", fontFamily: "'Fruktur', serif" },
  { name: "Germania One", fontFamily: "'Germania One', cursive" },
  { name: "Gloria Hallelujah", fontFamily: "'Gloria Hallelujah', cursive" },
  { name: "Gorditas", fontFamily: "'Gorditas', cursive" },
  { name: "Graduate", fontFamily: "'Graduate', serif" },
  { name: "Henny Penny", fontFamily: "'Henny Penny', cursive" },
  { name: "Iceland", fontFamily: "'Iceland', cursive" },
  { name: "Indie Flower", fontFamily: "'Indie Flower', cursive" },
  { name: "Itim", fontFamily: "'Itim', cursive" },
  { name: "Josefin Slab", fontFamily: "'Josefin Slab', serif" },
  { name: "Kaushan Script", fontFamily: "'Kaushan Script', cursive" },
  { name: "Khula", fontFamily: "'Khula', sans-serif" },
  { name: "Knewave", fontFamily: "'Knewave', cursive" },
  { name: "Montserrat Alternates", fontFamily: "'Montserrat Alternates', sans-serif" },
  { name: "Nixie One", fontFamily: "'Nixie One', cursive" },
  { name: "Nova Mono", fontFamily: "'Nova Mono', monospace" },
  { name: "Orbitron", fontFamily: "'Orbitron', sans-serif" },
  { name: "Pathway Gothic One", fontFamily: "'Pathway Gothic One', sans-serif" },
  { name: "Poiret One", fontFamily: "'Poiret One', sans-serif" },
  { name: "PT Sans Narrow", fontFamily: "'PT Sans Narrow', sans-serif" },
  { name: "Ribeye", fontFamily: "'Ribeye', cursive" },
  { name: "Righteous", fontFamily: "'Righteous', cursive" },
  { name: "Sarina", fontFamily: "'Sarina', cursive" },
  { name: "Sigmar One", fontFamily: "'Sigmar One', sans-serif" },
  { name: "Snowburst One", fontFamily: "'Snowburst One', cursive" },
  { name: "Sorts Mill Goudy", fontFamily: "'Sorts Mill Goudy', serif" },
  { name: "Source Sans Pro", fontFamily: "'Source Sans Pro', sans-serif" },
  { name: "Underdog", fontFamily: "'Underdog', cursive" },
  { name: "Varela Round", fontFamily: "'Varela Round', sans-serif" },
];

function FontItem({ name, fontFamily }: { name: string; fontFamily: string }) {
  return (
    <span className="block py-0.5" style={{ fontFamily }}>
      {name}
    </span>
  );
}

const FAQ_ITEMS = [
  {
    question:
      "Can I order blank items through Clothes2order?",
    answer:
      "Yes, first add your chosen items to your basket. Then go to your shopping basket; in the mini FAQs section here is an entry titled \"Want blank items?\". Click the link provided here to order your items without customisation.",
  },
  {
    question:
      "How do I order the same customisation in two different positions?",
    answer:
      "Simply select the same customisation twice at the first stage of the customisation process. If you require your customisation to be a different size in two different positions, you'll need to create two separate customisations.",
  },
  {
    question:
      "If I need to place several orders, will I be charged delivery for each order?",
    answer:
      "No. If you need to place multiple orders, our system will automatically remove/reduce the delivery charge on any orders placed before your first order is picked and packed. So, you can place multiple orders without incurring multiple delivery charges.",
  },
  {
    question:
      "Can I customise two of the same product, in the same size and colour, with different designs?",
    answer:
      "Our order process is designed to make it as fast and easy as possible to position your design on multiple items at the same time. As such, products are grouped together by product type, size and colour. If you need different designs on exactly the same products, you should place separate orders. You will not be charged extra delivery charges as detailed in question 3.",
  },
  {
    question: "Can I repeat a previous order?",
    answer:
      "Yes, you can repeat a previous order in a matter of seconds. Simply log into your account and click the \"Repeat Order\" link next to your order. This will add all your items to the basket and assign your customisations as on your previous order. All you need to do is pay for your order to complete it.",
  },
  {
    question: "Are the setup charges \"one-time\" fees?",
    answer:
      "Yes, once you have paid the setup charge for your customisation, you will automatically not be charged it again on any subsequent orders.",
  },
  {
    question:
      "Why does the preview image during the order process differ slightly to the image on the product page?",
    answer:
      "Unlike other personalised clothing websites, which may only offer a dozen products, at Clothes2order we offer hundreds of different clothing items and we often increase our range with quality new items. As such, it's not practical for us to professionally photograph every product front, back, left and right, in every colour, for our online product preview. What we do instead is just have a different preview image for each product type, so, for example, all \"mens short sleeve round neck t shirts\" use the same set of preview images. Your product will be in the design and style as shown on the product page before you added it to your basket. Remember, the online preview is just a quick visualisation of what your final product will look like; our expert team check every order to ensure it looks great when customised.",
  },
  {
    question: "Will you send me a proof of my order before production?",
    answer: (
      <>
        We want to make sure you are 100% happy with your design before we proceed
        to production. For printed designs our artwork team check your artwork for
        you and make sure we produce the best result possible. Proofs for print will
        only be sent for:
        <ul className="mt-3 list-disc space-y-1 pl-6">
          <li>Orders over £1000 (inc VAT)</li>
          <li>50 application or more of the same design</li>
        </ul>
        <p className="mt-3">
          For embroidered designs we will send you a proof for approval of your logo
          before we can proceed to production, so please check your emails regularly
          after placing an order. Please note we will not send a proof for text
          applications. This will be produced as you have inputted it into our site.
        </p>
      </>
    ),
  },
  {
    question: "What fonts are available when creating text designs?",
    answer: (
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-800">
            Embroidery fonts available:
          </h3>
          <div className="space-y-0.5 text-neutral-700">
            {EMBROIDERY_FONTS.map((f) => (
              <FontItem key={f.name} name={f.name} fontFamily={f.fontFamily} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-800">
            Printed fonts available:
          </h3>
          <div className="space-y-0.5 text-neutral-700">
            {PRINTED_FONTS.map((f) => (
              <FontItem key={f.name} name={f.name} fontFamily={f.fontFamily} />
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

export default function OrderProcessPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-amber-400 md:text-5xl">
              Order Process FAQs
            </h1>
            <p className="text-sm text-neutral-400">
              Below are a few answers to specific queries you may have when using
              our online order process. For a general guide to the order process,
              please see our{" "}
              <Link
                href="/ordering-guide"
                className="font-medium text-amber-400 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-300 hover:decoration-amber-300"
              >
                ordering guide
              </Link>
              . For questions relating to the uploading of logos or images, please
              see our{" "}
              <Link
                href="/artwork-guidelines"
                className="font-medium text-amber-400 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-300 hover:decoration-amber-300"
              >
                artwork guidelines
              </Link>
              .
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
            <span className="text-neutral-900">Order Process</span>
          </nav>

          {/* FAQ items */}
          <div className="space-y-12">
            {FAQ_ITEMS.map((item, index) => (
              <section
                key={index}
                id={`faq-${index + 1}`}
                className="scroll-mt-24 border-b border-neutral-200 pb-12 last:border-b-0 last:pb-0"
              >
                <h2 className="mb-4 flex items-start gap-2 text-xl font-bold uppercase tracking-wide text-neutral-900 md:text-2xl">
                  <span className="mt-0.5 shrink-0 text-amber-500">»</span>
                  {item.question}
                </h2>
                <div className="ml-6 text-neutral-600">
                  {typeof item.answer === "string" ? (
                    <p>{item.answer}</p>
                  ) : (
                    item.answer
                  )}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <section className="mt-16">
            <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-600">
                <QuestionMarkCircleIcon
                  className="h-8 w-8"
                  strokeWidth={1.5}
                />
              </span>
              <h2 className="text-xl font-bold uppercase tracking-wide text-neutral-900">
                Still have questions?
              </h2>
              <p className="max-w-md text-neutral-600">
                Our friendly UK based support team is here to help. Get in touch
                if you need any further assistance with your order.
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
