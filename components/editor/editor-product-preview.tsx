"use client";

import {
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
} from "@heroicons/react/24/outline";
import {
  getMockupImagePath,
  toColorSlug,
  type MockupView,
} from "lib/editor/mockups";
import { getMockupPlacement } from "lib/editor/placements";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSlotStates, type BuildState } from "lib/editor/build-state";

const ZOOM_MIN = 0.5;
const ZOOM_MAX = 2;
const ZOOM_STEP = 0.08;

const MOCKUP_VIEWS: { label: string; value: MockupView }[] = [
  { label: "Front", value: "front" },
  { label: "Back", value: "back" },
  { label: "Left", value: "left" },
  { label: "Right", value: "right" },
];

const VIEW_ORDER: MockupView[] = ["front", "back", "left", "right"];

function getFirstViewWithDesign(
  slotStates: Record<number, BuildState | null>,
  slug: string
): MockupView {
  for (const v of VIEW_ORDER) {
    const hasDesign = [1, 2, 3, 4, 5, 6].some((slot) => {
      const state = slotStates[slot];
      const hasPreview =
        state?.step4?.previewPng || state?.step4?.previewPngUrl;
      if (!hasPreview || !state?.step3) return false;
      return getMockupPlacement(slug, v, state.step3) !== null;
    });
    if (hasDesign) return v;
  }
  return "front";
}

type Position = {
  code: string;
  name: string;
  maxPrintWidthCm?: number;
  maxEmbroideryWidthCm?: number;
};

type EditorProductPreviewProps = {
  lineIdOrSku: string;
  productSlug: string;
  color: string;
  positions: Position[];
};

export function EditorProductPreview({
  lineIdOrSku,
  productSlug,
  color,
  positions,
}: EditorProductPreviewProps) {
  const [slotStates, setSlotStates] = useState<
    Record<number, BuildState | null>
  >({});
  const [view, setView] = useState<MockupView>("front");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [mockupError, setMockupError] = useState(false);
  const [fallbackAttempted, setFallbackAttempted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panRef = useRef(pan);
  const zoomRef = useRef(zoom);
  panRef.current = pan;
  zoomRef.current = zoom;
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; startPanX: number; startPanY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
  });

  const slug = productSlug || "fruit-of-the-loom-premium-polo";
  const colorSlug = toColorSlug(color);
  const effectiveColorSlug =
    fallbackAttempted && colorSlug !== "white" ? "white" : colorSlug;

  useEffect(() => {
    setMockupError(false);
    setFallbackAttempted(false);
  }, [color, view]);

  useEffect(() => {
    if (lineIdOrSku) {
      setSlotStates(getSlotStates(lineIdOrSku));
    } else {
      setSlotStates({});
    }
  }, [lineIdOrSku]);

  // Set initial view to first view where at least one design is visible
  // (fixes Back/Left/Right designs not showing when defaulting to "front")
  useEffect(() => {
    if (lineIdOrSku && Object.keys(slotStates).length > 0) {
      const firstView = getFirstViewWithDesign(slotStates, slug);
      setView(firstView);
    }
  }, [lineIdOrSku, slotStates, slug]);

  const designs = [1, 2, 3, 4, 5, 6]
    .map((slot) => {
      const state = slotStates[slot];
      const previewSrc =
        state?.step4?.previewPngUrl ?? state?.step4?.previewPng;
      if (!previewSrc || !state?.step3) return null;
      const pos = positions.find((p) => p.code === state.step3);
      const maxWidthCm =
        state.step2 === "embroidery"
          ? 25
          : (pos?.maxPrintWidthCm ?? 30);
      const recommendedWidth =
        state.step2 === "embroidery"
          ? 18
          : Math.max(1, Math.round(maxWidthCm * (25 / 30)));
      const widthCm = state.step5?.widthCm ?? recommendedWidth;
      const scaleRef =
        state.step2 === "embroidery" ? maxWidthCm : recommendedWidth;
      const designScale = widthCm / scaleRef;
      const placement = getMockupPlacement(slug, view, state.step3);
      if (!placement) return null;
      return {
        slot,
        previewSrc,
        placement,
        designScale,
      };
    })
    .filter((d): d is NonNullable<typeof d> => d !== null);

  const zoomIn = () => setZoom((z) => Math.min(ZOOM_MAX, z + 0.25));
  const zoomOut = () => setZoom((z) => Math.max(ZOOM_MIN, z - 0.25));

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const zoom = zoomRef.current;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const delta = -e.deltaY > 0 ? ZOOM_STEP : -ZOOM_STEP;
    const newZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom + delta));
    if (newZoom === zoom) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    const p = panRef.current;

    setPan({
      x: mouseX - (mouseX - p.x) * (newZoom / zoom),
      y: mouseY - (mouseY - p.y) * (newZoom / zoom),
    });
    setZoom(newZoom);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  const moveHandlerRef = useRef<(e: MouseEvent) => void>(() => {});
  const upHandlerRef = useRef<() => void>(() => {});

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.startPanX + e.clientX - dragRef.current.startX,
      y: dragRef.current.startPanY + e.clientY - dragRef.current.startY,
    });
  }, []);

  const handleMouseUp = useCallback(() => {
    dragRef.current.active = false;
    setIsDragging(false);
    const onMove = moveHandlerRef.current;
    const onUp = upHandlerRef.current;
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const p = panRef.current;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: p.x,
        startPanY: p.y,
      };
      setIsDragging(true);

      const onMove = (ev: MouseEvent) => handleMouseMove(ev);
      const onUp = () => {
        handleMouseUp();
      };
      moveHandlerRef.current = onMove;
      upHandlerRef.current = onUp;
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [handleMouseMove, handleMouseUp]
  );

  useEffect(() => {
    return () => {
      const onMove = moveHandlerRef.current;
      const onUp = upHandlerRef.current;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
          <span className="text-xs font-medium text-neutral-600">
            Change View
          </span>
          <div className="flex gap-1">
            {MOCKUP_VIEWS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setView(value);
                setMockupError(false);
                setPan({ x: 0, y: 0 });
                setZoom(1);
              }}
              className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                view === value
                  ? "bg-teal-600 text-white"
                  : "border border-neutral-300 text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {label}
            </button>
          ))}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 0.5}
            className="rounded border border-neutral-300 p-1.5 text-neutral-600 hover:bg-neutral-50 disabled:opacity-50"
            aria-label="Zoom out"
          >
            <MagnifyingGlassMinusIcon className="h-5 w-5" />
          </button>
          <span className="min-w-[3rem] text-center text-sm text-neutral-600">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 2}
            className="rounded border border-neutral-300 p-1.5 text-neutral-600 hover:bg-neutral-50 disabled:opacity-50"
            aria-label="Zoom in"
          >
            <MagnifyingGlassPlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative flex min-h-[600px] items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50"
        onMouseDown={handleMouseDown}
        style={{
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
        }}
      >
        <div
          className="flex items-center justify-center p-4"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          <div className="relative aspect-square max-h-[900px] w-full max-w-[900px] shrink-0">
            {!mockupError ? (
              <img
                src={getMockupImagePath(slug, effectiveColorSlug, view)}
                alt=""
                draggable={false}
                className="h-full w-full object-contain"
                onError={() => {
                  if (colorSlug !== "white" && !fallbackAttempted) {
                    setFallbackAttempted(true);
                    setMockupError(false);
                  } else {
                    setMockupError(true);
                  }
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-neutral-500">
                Mockup not found
              </div>
            )}
            {designs.map(({ slot, placement, previewSrc, designScale }) => (
              <div
                key={slot}
                className="absolute flex items-center justify-center overflow-visible"
                style={{
                  left: `${placement.xPercent * 100}%`,
                  top: `${placement.yPercent * 100}%`,
                  width: `${placement.widthPercent * 100}%`,
                  height: `${placement.heightPercent * 100}%`,
                }}
              >
                <div
                  className="flex shrink-0 items-center justify-center"
                  style={{ width: `${designScale * 100}%` }}
                >
                  <img
                    src={previewSrc}
                    alt=""
                    draggable={false}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
