import Link from "next/link";
import Footer from "components/layout/footer";
import {
  TruckIcon,
  MapPinIcon,
  GlobeAltIcon,
  ClockIcon,
  ArrowPathIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

export const metadata = {
  title: "Delivery and Returns",
  description:
    "Free delivery across mainland UK, international shipping, express options, and returns policy.",
};

const NAV_ITEMS = [
  { id: "mainland-uk", label: "Mainland UK" },
  { id: "non-mainland", label: "Non-Mainland UK" },
  { id: "express", label: "Express Delivery" },
  { id: "ireland", label: "Ireland" },
  { id: "europe", label: "European Delivery" },
  { id: "rest-of-world", label: "Rest of World" },
  { id: "order-grouping", label: "Order Grouping" },
  { id: "collection", label: "Collection" },
  { id: "delivery-times", label: "Delivery Times" },
  { id: "after-dispatch", label: "After Dispatch" },
  { id: "returns", label: "Returns & Cancellations" },
] as const;

export default function DeliveryPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-neutral-700">
            Home
          </Link>
          <span className="mx-2">→</span>
          <span className="text-neutral-900">Delivery Information</span>
        </nav>

        {/* Hero */}
        <div className="mb-16">
          <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-neutral-900 md:text-5xl">
            Delivery <span className="text-amber-500">Information</span>
          </h1>
          <p className="text-lg text-neutral-600">
            Free delivery across mainland UK for customised orders. Express
            options, international shipping, and full returns policy.
          </p>
        </div>

        {/* Quick nav */}
        <nav
          className="mb-16 rounded-xl border border-neutral-200 bg-neutral-50 p-6"
          aria-label="Page sections"
        >
          <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-amber-600">
            On this page
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm font-medium text-neutral-700 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-600 hover:decoration-amber-500"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mainland UK */}
        <section
          id="mainland-uk"
          className="scroll-mt-24 border-b border-neutral-200 pb-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <TruckIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              Mainland UK Delivery
            </h2>
          </div>
          <p className="mb-6 text-neutral-600">
            We offer free delivery across mainland UK for customised orders of
            £99 (ex. VAT) and over — FREE Economy Delivery (10 Working Days |
            Estimated).
          </p>

          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50">
                  <th className="px-4 py-3 font-bold uppercase tracking-wide text-neutral-900">
                    Delivery Option
                  </th>
                  <th className="px-4 py-3 font-bold uppercase tracking-wide text-neutral-900">
                    Price (ex. VAT)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                <tr>
                  <td className="px-4 py-3 text-neutral-700">
                    Economy Delivery (10 Working Days | Estimated)
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    Free on orders containing print or embroidery when you spend
                    over £99
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">
                    Economy Delivery (10 Working Days | Estimated)
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    £4.99
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">
                    Standard Delivery (7 Working Days | Estimated)
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    £5.79
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">
                    Express Dispatch (3 Working Days | Guaranteed)
                    <br />
                    <span className="text-xs text-neutral-500">
                      Includes Standard Delivery charge of £5.79
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    £5.79 + £2.99 extra per item Express Production Upgrade
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">
                    Next Day (Next Working Day | Guaranteed)
                    <br />
                    <span className="text-xs text-neutral-500">
                      Order selected products before 12:00pm to be eligible.
                      Includes Standard Delivery charge of £5.79.
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    £5.79 + £4.99 extra per item Priority Production Upgrade
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-neutral-500">
            *Delivery dates are subject to timely approval of artwork.
          </p>
        </section>

        {/* Non-Mainland UK */}
        <section
          id="non-mainland"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <MapPinIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              Non-Mainland UK, Remote Areas & BFPO
            </h2>
          </div>
          <p className="mb-4 text-neutral-600">
            The cost of Non-Mainland and Remote Area UK delivery is as follows:
          </p>
          <ul className="mb-4 list-disc space-y-1 pl-6 text-neutral-600">
            <li>Minimum charge up to 5 items: £5.79</li>
            <li>Items 5+: £1.00 each</li>
          </ul>
          <p className="text-neutral-600">
            Delivery to non-mainland and remote UK locations (including Northern
            Ireland) is capped at a maximum of £10.00, regardless of how much you
            order. Delivery to the Channel Islands is capped at a maximum of
            £20.00. BFPO delivery charges are not capped.
          </p>
        </section>

        {/* Express Delivery */}
        <section
          id="express"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <ClockIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              Express Delivery
            </h2>
          </div>
          <p className="text-neutral-600">
            Next Day and Express dispatch are available on selected orders (at
            additional cost).{" "}
            <Link
              href="/express-dispatch"
              className="font-medium text-amber-600 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-600 hover:decoration-amber-500"
            >
              Read more about our express delivery services
            </Link>
            , or shop for next day t shirt printing, fast turnaround personalised
            hoodies or our express polo shirts range.
          </p>
        </section>

        {/* Ireland */}
        <section
          id="ireland"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Ireland Delivery
          </h2>
          <p className="mb-4 text-neutral-600">
            The cost of Ireland delivery is as follows:
          </p>
          <ul className="mb-6 list-disc space-y-1 pl-6 text-neutral-600">
            <li>Minimum charge £9.99 for up to 4 items</li>
            <li>£0.50 per additional item up to 50 items</li>
            <li>£0.25 per item for over 50 items</li>
          </ul>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 text-sm text-neutral-700">
            <p className="mb-2">
              For deliveries into Ireland, you will be designated as the
              importer of record for this sale, and liable for any taxes, duties
              and fees on this sale. However, we have calculated these costs and
              enabled you to make a pre-payment and will pay these sums on your
              behalf to the relevant authorities via its logistics partner. By
              placing this order, you grant us the authority to transact the
              import on behalf of yourself and to pay the relevant taxes, duties
              and fees on your behalf. This means you will not face any
              unexpected charges upon receipt of the goods.
            </p>
            <p>
              We will request information from you during checkout to ensure
              smooth delivery — please make sure to provide a valid phone number
              and if you are a business an EU VAT number and EORI number.
            </p>
          </div>
        </section>

        {/* European Delivery */}
        <section
          id="europe"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <GlobeAltIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              European Delivery
            </h2>
          </div>
          <p className="mb-4 text-neutral-600">
            We deliver to: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czech
            Republic, Denmark, Estonia, Finland, France, Germany, Gibraltar,
            Greece, Hungary, Italy, Latvia, Lithuania, Luxembourg, Malta,
            Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia,
            Spain, Sweden, Ukraine.
          </p>
          <p className="mb-4 text-neutral-600">
            The cost of European delivery is as follows:
          </p>
          <ul className="mb-6 list-disc space-y-1 pl-6 text-neutral-600">
            <li>Minimum charge £25.00 for up to 5 items</li>
            <li>£0.50 per additional item up to 50 items</li>
            <li>£0.25 per item for over 50 items</li>
          </ul>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 text-sm text-neutral-700">
            <p>
              For deliveries into EU countries, you will be designated as the
              importer of record for this sale, and liable for any taxes, duties
              and fees on this sale. However, we have calculated these costs and
              enabled you to make a pre-payment and will pay these sums on your
              behalf to the relevant authorities via its logistics partner. By
              placing this order, you grant us the authority to transact the
              import on behalf of yourself and to pay the relevant taxes, duties
              and fees on your behalf. This means you will not face any
              unexpected charges upon receipt of the goods.
            </p>
          </div>
        </section>

        {/* Rest of World */}
        <section
          id="rest-of-world"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Rest of World Delivery
          </h2>
          <p className="mb-4 text-neutral-600">
            For Australia, Canada, Dubai, New Zealand, South Africa, Thailand,
            United States of America, delivery costs are as follows:
          </p>
          <p className="text-neutral-600">
            Minimum charge £10.00 for up to 4 items. £0.75 per item thereafter.
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            Please be aware that local taxes may apply at point of delivery.
          </p>
        </section>

        {/* Order Grouping */}
        <section
          id="order-grouping"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Order Grouping
          </h2>
          <p className="text-neutral-600">
            If you need to place multiple orders going to the same address, our
            system will automatically group these orders for you and remove/reduce
            (as appropriate) the delivery charge on orders placed after your
            initial order. To make use of this system, please place your
            additional orders as soon as possible as subsequent orders can only
            be grouped together if the garments on your initial order have not
            yet been picked by our warehouse.
          </p>
          <p className="mt-4 text-neutral-600">
            Please be aware that this service is only available to orders to
            Mainland UK.
          </p>
        </section>

        {/* Collection */}
        <section
          id="collection"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Collection
          </h2>
          <p className="text-neutral-600">
            We are also able to offer collection from our Manchester warehouse
            (M17 1EH). This can be selected during the order process. Collection
            is free, however any express production charges will still apply.
            We&apos;ll email you when your order is ready for collection.
          </p>
        </section>

        {/* Delivery Times */}
        <section
          id="delivery-times"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Delivery Times
          </h2>
          <p className="text-neutral-600">
            Standard dispatch for all orders is 5 working days, however at peak
            times the dispatch time can be longer. If you need your order by a
            specific date we will try and work towards this for you, but we can
            only guarantee a dispatch date if you select and pay for our express
            dispatch service.
          </p>
          <p className="mt-4 text-neutral-600">
            An estimated delivery date will be displayed when you process your
            order. Please note, this date is dependent on you promptly responding
            to any communication from us, such as to approve an embroidery proof.
            Failure to do so may impact on our ability to meet the originally
            specified timeframe.
          </p>
        </section>

        {/* After Dispatch */}
        <section
          id="after-dispatch"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
            After Dispatch
          </h2>
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Your Delivery
          </h3>
          <p className="mb-6 text-neutral-600">
            Deliveries are usually made from Monday to Friday between 8am and
            6pm. There are no deliveries at weekends or on public holidays. We
            are not able to deliver to PO BOX addresses. We will notify you by
            e-mail when your order is dispatched. You can check the delivery
            status by logging into your account on the website.
          </p>
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            What happens if I am not in to receive the order?
          </h3>
          <p className="text-neutral-600">
            If the driver does not find you in to receive the goods, he will try
            again the next day. Normally two attempts will be made to deliver
            the goods. The driver will leave a message quoting a telephone
            number. Please ring this number to arrange a new delivery date.
          </p>
          <p className="mt-4 text-neutral-600">
            If they are unable to contact you at all, the entire delivery will
            be returned to our warehouse. In this case you will need to pay for
            the goods to be redelivered again.
          </p>
        </section>

        {/* Returns and Cancellations */}
        <section
          id="returns"
          className="scroll-mt-24 border-b border-neutral-200 py-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600">
              <ArrowPathIcon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              Returns and Cancellations
            </h2>
          </div>

          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            What happens if I want to cancel an order?
          </h3>
          <p className="mb-6 text-neutral-600">
            We try to ensure the shortest possible delivery time. In order to be
            able to offer you a fast delivery service, many orders will be
            dispatched within hours. This means that unfortunately it is not
            always possible to cancel your order.
          </p>
          <p className="mb-6 text-neutral-600">
            Expenses are incurred once an order is placed with us including
            artwork production, ordering of materials, and placement of orders
            with vendors which are subject to their cancellation or restocking
            policies and charges. If an order is cancelled once placed, we
            reserve the right to charge for artwork fees, restocking costs and
            any other expenses incurred by us between the time we received your
            payment and the cancellation request was received.
          </p>

          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Returns
          </h3>
          <p className="mb-4 text-neutral-600">
            Blank products can be returned to us within 14 days of delivery for a
            refund of the cost of the item. Please contact customer services with
            your order number if you would like to return blank items and they
            will provide further instructions.
          </p>
          <p className="mb-4 text-neutral-600">
            Our goal is one-hundred percent customer satisfaction, so if you are
            unhappy with your order please contact us. Where we provide
            personalised goods, however, we cannot accept returns unless we have
            made a mistake or the garments are faulty. Please return any faulty
            goods to us within 30 days of receipt for investigation. Please be
            aware The Distance Selling Regulations Act of 2000 does not apply to
            &quot;personalised goods or goods made to a consumer&apos;s
            specification&quot;.
          </p>
          <p className="mb-4 text-neutral-600">
            Before placing your order, please be careful to check product size
            information. As we supply garments from different manufacturers there
            is no such thing as a standard size — for example a medium produced by
            Fruit of the Loom may differ to a medium by Gildan. On every product
            there is accurate sizing information for that item under the
            &apos;Sizing information&apos; tab, just to the right of the product
            description.
          </p>
          <p className="mb-4 text-neutral-600">
            This will give you the information you need to make a decision on
            the sizes you wish to order that product in. Once a garment is
            personalised we can only accept returns based on sizing issues if the
            product does not measure what we say it will on that items size
            information. If you receive garments that do not measure what we say,
            please contact us where our customer service team will be happy to
            help.
          </p>
          <p className="text-neutral-600">
            All personalised items are made to order; this includes items
            purchased from our &quot;pre-designed&quot; section or items
            purchased through affiliated merchandise stores.
          </p>
        </section>

        {/* CTA */}
        <section className="scroll-mt-24 py-12">
          <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-amber-400 bg-amber-50/50 p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-600">
              <QuestionMarkCircleIcon className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <h2 className="text-xl font-bold uppercase tracking-wide text-neutral-900">
              Any Other Questions?
            </h2>
            <p className="max-w-md text-neutral-600">
              If you have any other delivery related questions, simply contact
              our friendly UK based support team who will be happy to answer any
              questions you have.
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
