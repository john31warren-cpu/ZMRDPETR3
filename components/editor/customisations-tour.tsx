"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "customisations-tour-completed-v2";

export type TourStep = {
  id: string;
  target: string;
  title: string;
  description: string;
};

const TOUR_STEPS: TourStep[] = [
  {
    id: "products",
    target: "[data-tour='products']",
    title: "Your products",
    description:
      "Here are the products in your basket. The highlighted product is the one you are currently customising. You can click each thumbnail to customise each product individually.",
  },
  {
    id: "slot-1",
    target: "[data-tour='slot-1']",
    title: "Upload or create your first customisation.",
    description:
      "This is where you can upload your first logo/design file, create a text customisation or access your library of previously used designs if you're a returning customer.",
  },
  {
    id: "slots",
    target: "[data-tour='slots']",
    title: "Add more designs to your products",
    description:
      "You can upload or create additional customisations to add to your order.",
  },
  {
    id: "advanced-options",
    target: "[data-tour='advanced-options']",
    title: "Advanced options",
    description:
      "In this table you can see all your products and customisations. This area is useful for applying a customisation quickly to all products, adding individual names and numbers or adding printed labels.",
  },
  {
    id: "checkout",
    target: "[data-tour='checkout']",
    title: "Checkout",
    description:
      "Once you have finished customising your products you can click to proceed to checkout where you can select delivery speed, review your order and pay.",
  },
];

function getBoundingClientRect(selector: string): DOMRect | null {
  if (typeof document === "undefined") return null;
  const el = document.querySelector(selector);
  return el?.getBoundingClientRect() ?? null;
}

type FrozenPosition = { left: number; top: number };

const BUBBLE_WIDTH = 320;
const BUBBLE_HEIGHT = 260;
const GAP = 16;

/** Extra space below target to avoid covering (e.g. "+ Add more customisations" link) */
const AVOID_BELOW_EXTRA = 56;

function computeBubblePosition(
  targetRect: DOMRect,
  stepId?: string
): FrozenPosition {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  if (stepId === "checkout") {
    const left = Math.min(
      Math.max(
        targetRect.left + targetRect.width / 2 - BUBBLE_WIDTH / 2,
        16
      ),
      vw - BUBBLE_WIDTH - 16
    );
    const top = Math.min(
      targetRect.bottom + GAP,
      vh - BUBBLE_HEIGHT - 16
    );
    return { left, top };
  }

  const avoidBelow = stepId === "slots";
  const effectiveBottom = avoidBelow
    ? targetRect.bottom + AVOID_BELOW_EXTRA
    : targetRect.bottom;

  const candidates: { left: number; top: number }[] = avoidBelow
    ? [
        { left: targetRect.left - BUBBLE_WIDTH - GAP, top: targetRect.top },
        { left: targetRect.left, top: targetRect.top - BUBBLE_HEIGHT - GAP },
        { left: targetRect.right + GAP, top: targetRect.top },
        { left: targetRect.left, top: effectiveBottom + GAP },
      ]
    : [
        { left: targetRect.right + GAP, top: targetRect.top },
        { left: targetRect.left - BUBBLE_WIDTH - GAP, top: targetRect.top },
        { left: targetRect.left, top: targetRect.bottom + GAP },
        { left: targetRect.left, top: targetRect.top - BUBBLE_HEIGHT - GAP },
      ];

  for (const pos of candidates) {
    const bubbleRect = {
      left: pos.left,
      right: pos.left + BUBBLE_WIDTH,
      top: pos.top,
      bottom: pos.top + BUBBLE_HEIGHT,
    };
    const inViewport =
      bubbleRect.left >= 16 &&
      bubbleRect.right <= vw - 16 &&
      bubbleRect.top >= 16 &&
      bubbleRect.bottom <= vh - 16;
    const overlaps =
      bubbleRect.left < targetRect.right + GAP &&
      bubbleRect.right > targetRect.left - GAP &&
      bubbleRect.top < effectiveBottom + GAP &&
      bubbleRect.bottom > targetRect.top - GAP;
    if (inViewport && !overlaps) {
      return { left: pos.left, top: pos.top };
    }
  }

  return {
    left: Math.min(
      Math.max(targetRect.left - BUBBLE_WIDTH - GAP, 16),
      vw - BUBBLE_WIDTH - 16
    ),
    top: Math.min(
      Math.max(targetRect.top, 16),
      vh - BUBBLE_HEIGHT - 16
    ),
  };
}

export function CustomisationsTour({
  onComplete,
  visible = true,
}: {
  onComplete?: () => void;
  visible?: boolean;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [frozenBubblePos, setFrozenBubblePos] = useState<FrozenPosition | null>(
    null
  );
  const lastStepIdRef = useRef<string | null>(null);

  const step = TOUR_STEPS[stepIndex];
  const isLastStep = stepIndex === TOUR_STEPS.length - 1;

  const updatePosition = useCallback(() => {
    if (!step) return;
    const rect = getBoundingClientRect(step.target);
    setTargetRect(rect);
  }, [step]);

  useEffect(() => {
    if (!step) return;
    lastStepIdRef.current = null;
    updatePosition();
    const resizeObserver = new ResizeObserver(updatePosition);
    const el = document.querySelector(step.target);
    if (el) resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [step, updatePosition]);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  // Freeze bubble position when we have targetRect for current step – never update on scroll
  useEffect(() => {
    if (!step || !targetRect || typeof document === "undefined") return;
    if (lastStepIdRef.current === step.id) return;
    lastStepIdRef.current = step.id;
    setFrozenBubblePos(computeBubblePosition(targetRect, step.id));
  }, [step, targetRect]);

  const stopTour = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore
    }
    setIsVisible(false);
    onComplete?.();
  }, [onComplete]);

  const goNext = useCallback(() => {
    if (isLastStep) {
      stopTour();
    } else {
      setStepIndex((i) => i + 1);
    }
  }, [isLastStep, stopTour]);

  const goBack = useCallback(() => {
    setStepIndex((i) => Math.max(0, i - 1));
  }, []);

  const isFirstStep = stepIndex === 0;

  if (!visible || !step || !isVisible) return null;

  const tourContent = (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      {/* Backdrop - only the popover area is interactive via pointer-events-auto */}
      <div
        className="absolute inset-0 bg-black/20 pointer-events-auto"
        onClick={stopTour}
        aria-hidden="true"
      />
      {/* Highlight ring around target */}
      {targetRect && (
        <div
          className="absolute pointer-events-none ring-2 ring-teal-500 ring-offset-2 rounded-lg transition-all duration-200"
          style={{
            left: targetRect.left - 8,
            top: targetRect.top - 8,
            width: targetRect.width + 16,
            height: targetRect.height + 16,
          }}
        />
      )}
      {/* Popover – fixed position, never moves on scroll */}
      <div
        className="fixed z-10 w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-neutral-200 bg-white p-4 shadow-xl pointer-events-auto"
        style={{
          left: frozenBubblePos ? frozenBubblePos.left : "50%",
          top: frozenBubblePos ? frozenBubblePos.top : "50%",
          transform: frozenBubblePos ? "none" : "translate(-50%, -50%)",
        }}
      >
        <p className="mb-2 text-xs font-medium text-neutral-500">
          {stepIndex + 1}/{TOUR_STEPS.length}
        </p>
        <h3 className="text-base font-semibold text-neutral-900">{step.title}</h3>
        <p className="mt-1 text-sm text-neutral-600">{step.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={stopTour}
            className="rounded px-3 py-1.5 text-sm font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200"
          >
            Stop Tour
          </button>
          <div className="flex items-center gap-2">
            {!isFirstStep && (
              <button
                type="button"
                onClick={goBack}
                className="rounded px-3 py-1.5 text-sm font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={goNext}
              className="rounded px-4 py-1.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700"
            >
              {isLastStep ? "Close" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(tourContent, document.body)
    : null;
}

export function shouldShowCustomisationsTour(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_KEY) !== "true";
  } catch {
    return false;
  }
}

export function resetCustomisationsTour(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
