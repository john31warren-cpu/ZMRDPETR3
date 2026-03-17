export function WhoWeAre() {
  return (
    <section
      className="relative w-full overflow-hidden"
      aria-labelledby="who-we-are-heading"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/who-we-are-workwear-camberley.png"
          alt=""
          className="h-full w-full object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[400px] max-w-7xl flex-col gap-8 px-4 py-16 md:min-h-[450px] md:flex-row md:items-center md:gap-16 md:px-6 md:py-20 lg:gap-24">
        {/* Left: WHO WE ARE title */}
        <div className="-ml-8 -mt-8 flex-shrink-0 md:-ml-16 md:-mt-12 lg:-ml-24">
          <h2
            id="who-we-are-heading"
            className="text-5xl font-bold uppercase tracking-tight md:text-6xl lg:text-7xl"
          >
            <span className="text-white">Who</span>
            <br />
            <span className="text-amber-400">We Are</span>
          </h2>
        </div>

        {/* Right: Description text - centered */}
        <div className="flex flex-1 justify-center">
          <div className="max-w-2xl text-center text-white">
            <p className="text-xl font-semibold md:text-2xl">
              Custom Workwear Printing, Embroidery & Branded Clothing in{" "}
              <span className="text-amber-400">Camberley</span>
            </p>
            <div className="mt-6 border-b border-white/80" aria-hidden />
            <p className="mt-6 text-base leading-relaxed text-white/95 md:text-lg">
              We help businesses across Camberley create professional branded
              uniforms with high quality printing and embroidery. Our range
              includes corporate workwear, hi-vis clothing, logistics uniforms,
              healthcare scrubs, and construction workwear. Whether you need
              uniforms for a small team or a large workforce, we provide
              reliable, professional solutions to represent your company.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
