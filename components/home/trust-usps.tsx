import {
  CheckBadgeIcon,
  ClockIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";

const TRUST_ITEMS = [
  { icon: CheckBadgeIcon, text: "Quality materials" },
  { icon: ClockIcon, text: "Fast turnaround" },
  { icon: ShoppingBagIcon, text: "From 1 piece" },
  { icon: TruckIcon, text: "Track your order" },
] as const;

export function TrustUsps() {
  return (
    <section
      className="w-full bg-white px-4 py-10 md:px-6 md:py-12"
      aria-label="Trust and USPs"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
        {TRUST_ITEMS.map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="flex flex-col items-center text-center md:items-start md:text-left"
          >
            <span
              className="mb-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600"
              aria-hidden
            >
              <Icon className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <p className="text-sm font-medium text-neutral-700">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
