"use client";

import { type ReactElement, type ReactNode, cloneElement, useCallback, useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

const COMPACT_THRESHOLD_PX = 60; // scroll down: switch to compact above this
const FULL_THRESHOLD_PX = 30; // scroll up: switch to full below this (hysteresis)

function ScrollAwareHeader({ children }: Readonly<{ children: ReactNode }>) {
  const [compact, setCompact] = useState(false);
  const ticking = useRef(false);

  const update = useCallback(() => {
    const scrollY = globalThis.window?.scrollY ?? 0;
    setCompact((prev) => {
      if (scrollY < FULL_THRESHOLD_PX) return false;
      if (scrollY > COMPACT_THRESHOLD_PX) return true;
      return prev; // dead zone 30–60px: keep current state
    });
    ticking.current = false;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update);
    };

    globalThis.window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => globalThis.window.removeEventListener("scroll", onScroll);
  }, [update]);

  const child = Array.isArray(children) ? children[0] : children;
  const element = cloneElement(child as ReactElement<{ className?: string }>, {
    className: clsx(
      (child as ReactElement<{ className?: string }>).props.className,
      "group transition-[padding] duration-200 ease-out",
      compact && "header-compact"
    ),
  });

  return <div className="sticky top-0 z-40 w-full">{element}</div>;
}

export default ScrollAwareHeader;
