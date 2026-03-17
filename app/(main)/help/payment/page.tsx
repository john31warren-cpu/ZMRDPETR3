import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Payment – Invoice, Receipt & Payment Options",
  description:
    "How to get a copy of your invoice or receipt. Payment options: debit card, credit card, PayPal. Secure payment information.",
};

export default function PaymentHelpPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Payment
            </h1>
            <p className="text-lg text-neutral-300">
              Secure payment options, invoices and receipts. Everything you need
              to know about paying for your order.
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
            <span className="text-neutral-900">Payment</span>
          </nav>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Copy of invoice/receipt
              </h2>
              <p className="mb-4 text-neutral-600">
                To get a copy of your invoice, please log into your account and
                click &quot;my account&quot; in the top right-hand side.
              </p>
              <p className="mb-4 text-neutral-600">
                Please scroll down to your order history and you will see the
                option to print your invoice on the right.
              </p>
              <p className="mb-4 text-neutral-600">
                If you need a copy of your invoice or receipt, simply log into
                your account and open the &quot;My Account&quot; section located
                in the top right corner of the website.
              </p>
              <p className="text-neutral-600">
                From there, navigate to Order History, where you will be able to
                view your past orders. Next to each order you will find the
                option to download or print your invoice.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Payment Options
              </h2>
              <p className="mb-4 text-neutral-600">
                We offer several convenient payment methods to make your
                purchase quick and secure.
              </p>
              <p className="mb-2 text-neutral-600">
                Accepted payment methods include:
              </p>
              <ul className="list-inside list-disc space-y-1 text-neutral-600">
                <li>Debit card</li>
                <li>Credit card</li>
                <li>PayPal</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Paying by Debit or Credit Card
              </h2>
              <p className="mb-4 text-neutral-600">
                You can securely complete your payment on our website using most
                major debit or credit cards, including:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>Visa</li>
                <li>Mastercard</li>
                <li>American Express (AMEX)</li>
                <li>Debit Cards</li>
              </ul>
              <p className="text-neutral-600">
                All transactions are processed through a secure payment system to
                ensure your information remains protected.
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
