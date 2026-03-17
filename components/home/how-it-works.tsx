import {
  PaintBrushIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";

export type HowItWorksStep = {
  title: string;
  description: string;
};

const HOW_IT_WORKS_STEPS: ReadonlyArray<HowItWorksStep> = [
  {
    title: "Choose a product",
    description:
      "Browse categories and pick a t‑shirt, polo, hoodie or another item. Add it to the cart.",
  },
  {
    title: "Add your design",
    description:
      "In the cart, click ‘Edit design’. Upload your logo or add text. Choose print or embroidery.",
  },
  {
    title: "Place your order",
    description:
      "Submit your order. We'll produce and deliver it. From one piece upwards.",
  },
];

const STEP_ICONS = [
  ShoppingBagIcon,
  PaintBrushIcon,
  TruckIcon,
] as const;

export function HowItWorks() {
  return (
    <section
      className="w-full bg-neutral-900 px-4 py-16 md:px-6 md:py-24"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="how-it-works-heading"
          className="mb-12 text-center text-2xl font-bold uppercase tracking-wide text-white md:mb-16 md:text-3xl"
        >
          How it works
        </h2>

        <div className="grid gap-10 md:grid-cols-3 md:gap-14">
        {HOW_IT_WORKS_STEPS.map((step, i) => {
          const Icon = STEP_ICONS[i]!;
          return (
            <div
              key={step.title}
              className="flex flex-col items-center rounded-xl border border-neutral-700 bg-neutral-800 p-8 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-400/20 text-amber-400"
                aria-hidden
              >
                <Icon className="h-8 w-8" strokeWidth={1.5} />
              </span>
              <h3 className="text-lg font-bold uppercase tracking-wide text-white md:text-xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 md:text-base">
                {step.description}
              </p>
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
}
