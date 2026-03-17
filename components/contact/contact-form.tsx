"use client";

import { useState } from "react";
import LoadingDots from "components/loading-dots";

const PHONE = "0800 012 2602";
const EMAIL = "workwearcustomprint@gmail.com";

export function ContactForm({ compact }: { compact?: boolean }) {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  return (
    <div className="w-full">
      {!compact && (
      <p className="mb-8 text-neutral-700">
        Need to get in touch with us? There's a few ways you can get in touch with the team. You can
        fill out the form below or send us an email to{" "}
        <a
          href={`mailto:${EMAIL}`}
          className="font-medium text-amber-600 hover:text-amber-500 underline"
        >
          {EMAIL}
        </a>{" "}
        with any questions or queries. We'll be sure to get a response over to you within 24 hours. If
        your query is urgent, or you'd prefer to talk it through, please give our friendly team a
        call on{" "}
        <a
          href={`tel:${PHONE.replace(/\s/g, "")}`}
          className="font-medium text-amber-600 hover:text-amber-500 underline"
        >
          {PHONE}
        </a>
        .
      </p>
      )}

      {submitStatus === "success" ? (
        <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
          <p className="text-lg font-semibold text-green-800">Thank you for your message!</p>
          <p className="mt-2 text-green-700">We'll get back to you within 24 hours.</p>
        </div>
      ) : submitStatus === "error" ? (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          <p className="font-medium">Something went wrong.</p>
          <p className="mt-1 text-sm">Please try again or email us directly.</p>
        </div>
      ) : null}

      {submitStatus !== "success" && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            const formData = new FormData(e.currentTarget);
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                body: formData,
              });
              if (res.ok) {
                setSubmitStatus("success");
              } else {
                setSubmitStatus("error");
              }
            } catch {
              setSubmitStatus("error");
            } finally {
              setLoading(false);
            }
          }}
          className="space-y-5"
        >
          {!compact && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-neutral-900">Get In Touch</h2>
              <p className="text-sm text-neutral-600">
                Please use the form below to send us a message. If you have an order number, please
                include this in the field provided. Please note, our customer service department is
                closed on English bank holidays.
              </p>
            </div>
          )}

          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Customer Name <span className="text-amber-600">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Email <span className="text-amber-600">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Phone number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="Your phone number"
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Query Subject <span className="text-amber-600">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="Your query subject"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-neutral-800">
              What can I help you with? <span className="text-amber-600">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
              placeholder="Your message..."
            />
          </div>

          <div>
            <label htmlFor="contact-attachment" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Attachment
            </label>
            <input
              id="contact-attachment"
              name="attachment"
              type="file"
              className="block w-full text-sm text-neutral-600 file:mr-4 file:rounded-lg file:border-0 file:bg-neutral-200 file:px-4 file:py-2 file:text-sm file:font-medium file:text-neutral-800 hover:file:bg-neutral-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300 disabled:opacity-70"
          >
            {loading ? <LoadingDots className="bg-neutral-900" /> : "Send your query"}
          </button>
        </form>
      )}
    </div>
  );
}
