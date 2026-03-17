"use client";

import { clsx } from "clsx";
import type { HeroSlide } from "components/home/hero-config";
import Link from "next/link";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 7000;
const TEXT_TRANSITION_MS = 250;

function HeroImage({
  image,
  alt,
  className,
}: Readonly<{
  image?: string;
  alt: string;
  className?: string;
}>) {
  if (image) {
    return <img src={image} alt={alt} className={className} sizes="100vw" />;
  }
  return (
    <div
      className={clsx(
        className,
        "bg-gradient-to-br from-neutral-300 to-neutral-400",
      )}
      aria-hidden
    />
  );
}

function renderHeadingLine(
  line: string,
  wordsToHighlight: string[] = [],
): React.ReactNode {
  for (const word of wordsToHighlight) {
    if (line.includes(word)) {
      const parts = line.split(word);
      return (
        <>
          {parts[0]}
          <span className="text-amber-400">{word}</span>
          {parts[1] ?? ""}
        </>
      );
    }
  }
  return line;
}

export function Hero({
  slides = [],
  highlightWords = ["Corporate"],
}: {
  slides?: HeroSlide[];
  highlightWords?: string[];
}) {
  const safeSlides = slides ?? [];
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(next);
  }, []);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (safeSlides.length === 0) return;
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % safeSlides.length);
    }, AUTO_ADVANCE_MS);
  }, [safeSlides.length]);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return () => {};
    }
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, startTimer, safeSlides.length]);

  const handleDotClick = useCallback(
    (i: number) => {
      goTo(i);
      if (!isPaused) startTimer();
    },
    [goTo, isPaused, startTimer],
  );

  if (safeSlides.length === 0) return null;

  return (
    <section
      aria-label="Hero carousel"
      className="relative w-full min-h-[55vh] md:min-h-[580px] lg:min-h-[620px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform ease-out"
          style={{
            width: `${safeSlides.length * 100}%`,
            transform: `translateX(-${(index / safeSlides.length) * 100}%)`,
            transitionDuration: "400ms",
          }}
        >
          {safeSlides.map((slide) => (
            <div
              key={`img-${slide.heading}-${slide.subtitle}`}
              className="h-full min-h-[50vh] w-full flex-shrink-0 md:min-h-[500px]"
              style={{ width: `${100 / safeSlides.length}%` }}
            >
              <HeroImage
                image={slide.image}
                alt={slide.heading}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" aria-hidden />

      {/* Text overlay - left-aligned, centered vertically */}
      <div className="relative flex min-h-[50vh] flex-col justify-center px-6 py-16 md:min-h-[500px] md:px-12 md:py-24 lg:px-16">
        <div className="relative min-h-[180px] w-full max-w-2xl">
          {safeSlides.map((slide, i) => (
            <div
              key={`${slide.heading}-${slide.subtitle}`}
              className="absolute inset-0 flex flex-col items-start justify-center transition-opacity duration-200 ease-out"
              style={{
                opacity: i === index ? 1 : 0,
                pointerEvents: i === index ? "auto" : "none",
                transitionDuration: `${TEXT_TRANSITION_MS}ms`,
              }}
            >
              {slide.subtitle ? (
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-white/90 md:text-base">
                  {slide.subtitle}
                </p>
              ) : null}
              <h1 className="text-4xl font-extrabold uppercase leading-tight tracking-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl xl:text-7xl">
                {slide.heading.includes("\n") ? (
                  slide.heading.split("\n").map((line, idx) => (
                    <span key={idx} className="block whitespace-nowrap">
                      {renderHeadingLine(
                        line,
                        slide.highlightWords ?? highlightWords,
                      )}
                    </span>
                  ))
                ) : (
                  slide.heading
                )}
              </h1>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons - fixed at bottom */}
      <div className="absolute bottom-14 left-6 flex flex-wrap gap-4 md:left-12 lg:left-16">
        <Link
          href="/all-products"
          className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-neutral-900 shadow-lg transition-all hover:bg-amber-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-transparent"
        >
          Browse Workwear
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
        <Link
          href="/help"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-neutral-900/80 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all hover:bg-white hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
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

      {/* Pagination dots - bottom left */}
      <div
        className="absolute bottom-6 left-6 flex gap-2 md:left-12 lg:left-16"
        role="tablist"
        aria-label="Hero slides"
      >
        {safeSlides.map((slide, i) => (
          <button
            key={`dot-${slide.heading}-${slide.subtitle}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            className={clsx(
              "h-2.5 w-2.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-transparent",
              i === index ? "bg-amber-400" : "bg-white/50",
            )}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>
    </section>
  );
}
