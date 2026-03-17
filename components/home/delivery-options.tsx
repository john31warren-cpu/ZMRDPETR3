import { DELIVERY_OPTIONS } from "./delivery-options-config";

export function DeliveryOptions() {
  return (
    <section
      className="w-full bg-neutral-50 px-4 py-16 md:px-6 md:py-20"
      aria-labelledby="delivery-options-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="delivery-options-heading"
          className="mb-12 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:mb-14 md:text-3xl"
        >
          Delivery options
        </h2>

        <div className="grid gap-8 md:grid-cols-4 md:gap-6">
          {DELIVERY_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.id}
                className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md md:p-8"
              >
                <span
                  className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-600"
                  aria-hidden
                >
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="text-lg font-bold uppercase tracking-wide text-neutral-900 md:text-xl">
                  {opt.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {opt.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
