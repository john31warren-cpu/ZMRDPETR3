export function FeatureBar() {
  const features = [
    "Online shopping",
    "Built for work",
    "From 1 piece",
    "Fast turnaround",
    "Quality materials",
  ];

  return (
    <div className="w-full bg-amber-400 py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 text-sm font-bold uppercase tracking-wide text-neutral-900 md:gap-8">
        {features.map((feature, i) => (
          <span key={feature} className="flex items-center gap-4">
            {feature}
            {i < features.length - 1 && (
              <span className="text-neutral-700" aria-hidden>
                *
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
