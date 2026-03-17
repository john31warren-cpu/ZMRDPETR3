import {
  TrophyIcon,
  ShieldCheckIcon,
  TagIcon,
} from "@heroicons/react/24/outline";

const REASONS = [
  {
    number: "01",
    icon: TrophyIcon,
    title: "Quality workwear since day one",
    description:
      "We supply durable, professional garments and add your logo with clean printing or embroidery. Built for real work.",
  },
  {
    number: "02",
    icon: ShieldCheckIcon,
    title: "Quality & reliable service",
    description:
      "From mockup approval to delivery, we ensure your branded workwear meets your standards. Fast turnaround when you need it.",
  },
  {
    number: "03",
    icon: TagIcon,
    title: "Competitive pricing",
    description:
      "Transparent pricing from 1 piece upwards. Bulk orders get custom quotes. No hidden costs.",
  },
] as const;

export function ReasonsToShop() {
  return (
    <section
      className="relative w-full bg-neutral-100 px-4 py-20 md:px-6 md:py-28"
      aria-labelledby="reasons-heading"
    >
      <div className="relative mx-auto max-w-6xl">
        <h2
          id="reasons-heading"
          className="text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-4xl"
        >
          Reasons to shop
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
          {REASONS.map(({ number, icon: Icon, title, description }) => (
            <div
              key={number}
              className="relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-8 shadow-sm"
            >
              <span
                className="absolute right-4 top-4 text-7xl font-bold text-amber-400"
                aria-hidden
              >
                {number}
              </span>
              <div className="relative">
                <span
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600"
                  aria-hidden
                >
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="text-lg font-bold uppercase tracking-wide text-neutral-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
