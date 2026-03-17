import { ContactForm } from "components/contact/contact-form";
import Link from "next/link";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with our team. Send us a message or give us a call.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-neutral-700">
          Home
        </Link>
        <span className="mx-2">→</span>
        <span className="text-neutral-900">Contact Us</span>
      </nav>

      <h1 className="mb-8 text-4xl font-bold text-neutral-900">Contact Us</h1>

      <ContactForm />
    </div>
  );
}
