"use client";

import { getMockupImagePath, type MockupView } from "lib/editor/mockups";
import { getMockupPlacement, hasPlacementForProduct } from "lib/editor/placements";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CM_TO_PX = 38; // ~96 DPI: 1 cm ≈ 37.8 px
const BASE_MOCKUP_COLOR_SLUG = "white";

/** Safely call canvas.toJSON(); can throw SecurityError with cross-origin iframes. */
function safeCanvasToJSON(
  canvas: { toJSON: () => unknown } | null
): unknown {
  if (!canvas) return null;
  try {
    return canvas.toJSON();
  } catch {
    return null;
  }
}

type PositionDesignState = {
  json: unknown;
  type: "print" | "print_1colour" | "embroidery";
  previewPng?: string;
};

/** Map position group (Front/Back/Left/Right/Other) to mockup view. Other → front for testing. */
function positionGroupToView(group: "Front" | "Back" | "Left" | "Right" | "Other"): MockupView {
  switch (group) {
    case "Back":
      return "back";
    case "Left":
      return "left";
    case "Right":
      return "right";
    case "Front":
    case "Other":
    default:
      return "front";
  }
}

function PreviewMockup({
  productSlug,
  colorSlug,
  productName,
  productImageUrl,
  allowedPositions,
  designByPosition,
}: {
  productSlug: string;
  colorSlug: string;
  productName: string;
  productImageUrl: string;
  allowedPositions: C2OPosition[];
  designByPosition: Record<string, PositionDesignState | undefined>;
}) {
  const [mockupError, setMockupError] = useState(false);
  // For now, base the primary view on the first position; overlays may use different placements.
  const basePosition = allowedPositions[0];
  const baseView = basePosition
    ? positionGroupToView(getPositionGroup(basePosition.name))
    : "front";
  const primaryMockupSrc = getMockupImagePath(productSlug, colorSlug, baseView);
  const src = !mockupError ? primaryMockupSrc : productImageUrl ?? "";
  const entries = Object.entries(designByPosition).filter(
    ([, state]) => !!state?.previewPng
  );

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="relative max-h-[70vh] w-full max-w-[400px]">
        {src ? (
          <>
            <img
              src={src}
              alt={productName}
              className="h-full w-full object-contain"
              onError={() => setMockupError(true)}
            />
            {!mockupError &&
              entries.map(([code, state]) => {
                const position = allowedPositions.find((p) => p.code === code);
                if (!position || !state?.previewPng) return null;
                const view = positionGroupToView(getPositionGroup(position.name));
                const placement = getMockupPlacement(productSlug, view, position.code);
                if (!placement) return null;
                return (
                  <div
                    key={code}
                    className="pointer-events-none absolute inset-0"
                  >
                    <div
                      className="absolute"
                      style={{
                        left: `${placement.xPercent * 100}%`,
                        top: `${placement.yPercent * 100}%`,
                        width: `${placement.widthPercent * 100}%`,
                        height: `${placement.heightPercent * 100}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <img
                        src={state.previewPng}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                );
              })}
          </>
        ) : (
          <div className="flex h-64 w-full items-center justify-center rounded border-2 border-dashed border-neutral-400 bg-neutral-200">
            <span className="text-sm text-neutral-500">Product preview</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Position codes that show a "Popular!" badge in the positions panel. */
const POPULAR_POSITION_CODES = ["5"]; // e.g. Left Chest

/** Image path for a position code. One image per code in public/editor/positions/ (e.g. 5.jpg). */
function positionImageSrc(code: string): string {
  return `/editor/positions/${code}.jpg`;
}

/** Group C2O position by name for the positions panel (Front / Back / Left / Right / Other). */
function getPositionGroup(name: string): "Front" | "Back" | "Left" | "Right" | "Other" {
  const n = name.toLowerCase();
  if (n.includes("back") || n.includes("shoulder blade")) return "Back";
  if (n.includes("left sleeve") || (n.includes("sleeve") && n.includes("left"))) return "Left";
  if (n.includes("right sleeve") || (n.includes("sleeve") && n.includes("right"))) return "Right";
  if (
    n.includes("chest") ||
    n.includes("bottom left") ||
    n.includes("bottom right") ||
    n.includes("top chest") ||
    n.includes("front of") ||
    n.includes("pocket") ||
    n.includes("collar") ||
    n.includes("left chest") ||
    n.includes("right chest") ||
    n.includes("centre chest") ||
    n.includes("hat") ||
    n.includes("mask") ||
    n.includes("tie") ||
    n.includes("towel") ||
    n.includes("bag")
  )
    return "Front";
  return "Other";
}

const POSITION_GROUP_ORDER: ("Front" | "Back" | "Left" | "Right" | "Other")[] = [
  "Front",
  "Back",
  "Left",
  "Right",
  "Other",
];

function PositionCard({
  code,
  name,
  isSelected,
  isPopular,
  onSelect,
}: {
  code: string;
  name: string;
  isSelected: boolean;
  isPopular: boolean;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const src = positionImageSrc(code);
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative flex flex-col overflow-hidden rounded border text-left transition-colors ${
        isSelected
          ? "border-teal-600 bg-teal-50"
          : "border-neutral-200 hover:border-neutral-300"
      }`}
    >
      {isPopular && (
        <span className="absolute right-0.5 top-0.5 z-10 rounded bg-amber-500 px-1 py-0.5 text-[9px] font-medium text-white">
          Popular!
        </span>
      )}
      <div className="aspect-square w-full min-h-[4.5rem] bg-neutral-100">
        {!imgError ? (
          <img
            src={src}
            alt=""
            className="h-full w-full object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-1">
            <span className="truncate text-center text-[10px] text-neutral-500">
              {name}
            </span>
          </div>
        )}
      </div>
      <span className="truncate px-1.5 py-0.5 text-[10px] font-medium text-neutral-700">
        {name}
      </span>
    </button>
  );
}

function hasDesignContent(json: unknown): boolean {
  if (json == null || typeof json !== "object") return false;
  const obj = json as { objects?: unknown[] };
  return Array.isArray(obj.objects) && obj.objects.length > 0;
}

type C2OPosition = {
  code: string;
  name: string;
  maxPrintWidthCm: number;
  maxEmbroideryWidthCm?: number;
};
type C2OProduct = {
  productName: string;
  sku: string;
  imageUrl: string;
  allowedPositions: string;
  allowedCustomisations?: string[];
};

export function ProductEditorClient() {
  const [product, setProduct] = useState<C2OProduct | null>(null);
  const [productError, setProductError] = useState(false);
  const [allPositions, setAllPositions] = useState<C2OPosition[]>([]);
  const [activePositionCode, setActivePositionCode] = useState<string | null>(null);
  const [designByPosition, setDesignByPosition] = useState<
    Record<string, PositionDesignState | undefined>
  >({});
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [zoom, setZoom] = useState(100);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [undoStack, setUndoStack] = useState<unknown[]>([]);
  const [redoStack, setRedoStack] = useState<unknown[]>([]);
  const [typeByPosition, setTypeByPosition] = useState<Record<string, "print" | "print_1colour" | "embroidery">>({});
  const [currentPositionObjectCount, setCurrentPositionObjectCount] = useState(0);
  const [productSlug, setProductSlug] = useState("");
  const [colorSlug, setColorSlug] = useState("");
  const [mockupImageError, setMockupImageError] = useState(false);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  const canvasRef = useRef<{
    toJSON: () => unknown;
    loadFromJSON: (j: unknown) => Promise<unknown>;
    add: (obj: unknown) => void;
    setDimensions: (w: number, h: number) => void;
    requestRenderAll: () => void;
    dispose: () => void;
    getWidth: () => number;
    getHeight: () => number;
  } | null>(null);
  const fabricRef = useRef<typeof import("fabric") | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const guideRef = useRef<unknown | null>(null);
  const panStateRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const effectiveProductSlug = productSlug || "fruit-of-the-loom-premium-polo";
  const allowedPositions = product
    ? allPositions.filter((p) => {
        const codes = product.allowedPositions.split(";").map((c) => c.trim());
        if (!codes.includes(p.code)) return false;
        return hasPlacementForProduct(effectiveProductSlug, p.code);
      })
    : [];
  const activePosition = allowedPositions.find((p) => p.code === activePositionCode);
  const activePositionType = activePositionCode ? typeByPosition[activePositionCode] : undefined;
  const maxWidthCm =
    activePosition && activePositionType === "embroidery"
      ? (activePosition.maxEmbroideryWidthCm ?? activePosition.maxPrintWidthCm)
      : activePosition?.maxPrintWidthCm ?? 0;
  const canvasWidth = maxWidthCm > 0 ? maxWidthCm * CM_TO_PX : 300;
  const canvasHeight = canvasWidth;
  const hasTypeForCurrentPosition = !!activePositionType;

  const otherPositionsWithContent = allowedPositions.filter((p) => {
    const state = designByPosition[p.code];
    return p.code !== activePositionCode && hasDesignContent(state?.json);
  });
  const currentPositionHasContent =
    activePositionCode &&
    (currentPositionObjectCount > 0 ||
      hasDesignContent(designByPosition[activePositionCode]?.json));
  const filledCount = otherPositionsWithContent.length + (currentPositionHasContent ? 1 : 0);
  const isFourthOrMore = !currentPositionHasContent && filledCount >= 3;
  const blockAddOnThisPosition = isFourthOrMore;

  const allowedCustomisations = (product?.allowedCustomisations ?? []).map((v) =>
    v.trim().toLowerCase()
  );
  const hasEmbroidery = allowedCustomisations.includes("embroidery");
  const hasPrint = allowedCustomisations.some(
    (v) => v === "print" || v === "print_1colour" || v === ""
  );
  const hasPrint1Colour = allowedCustomisations.includes("print_1colour");
  const decorationOptions: { type: "print" | "print_1colour" | "embroidery"; label: string }[] = [];
  if (hasPrint) decorationOptions.push({ type: "print", label: "Print (multi colour)" });
  if (hasPrint1Colour) decorationOptions.push({ type: "print_1colour", label: "Print (single colour)" });
  if (hasEmbroidery) decorationOptions.push({ type: "embroidery", label: "Embroidery" });

  // Product slug from URL for mockup path. Color for mockup is always the base white line-art.
  useEffect(() => {
    if (globalThis.window === undefined) return;
    const params = new URLSearchParams(globalThis.window.location.search);
    const fromUrlProduct = params.get("productSlug")?.trim() ?? "";
    if (fromUrlProduct) setProductSlug(fromUrlProduct);
    // We intentionally ignore the real color query param; editor mockup uses a single white line-art.
    setColorSlug(BASE_MOCKUP_COLOR_SLUG);
  }, []);

  // Testing fallback: when productSlug missing and product is polo (658-*), use polo slug + white base mockup.
  // Cart should normally send productSlug, but this keeps editor robust when opened directly.
  useEffect(() => {
    if (!product?.sku?.startsWith("658-")) return;
    setProductSlug((prev) => (prev ? prev : "fruit-of-the-loom-premium-polo"));
    setColorSlug(BASE_MOCKUP_COLOR_SLUG);
  }, [product?.sku]);

  // Reset mockup error when mockup URL changes (e.g. position/view changed)
  const mockupSrc =
    productSlug &&
    colorSlug &&
    activePosition
      ? getMockupImagePath(productSlug, colorSlug, positionGroupToView(getPositionGroup(activePosition.name)))
      : null;
  useEffect(() => {
    setMockupImageError(false);
  }, [mockupSrc]);

  // Resolve product by SKU and load positions; optional URL type prefills first position
  useEffect(() => {
    const sku =
      globalThis.window === undefined
        ? null
        : new URLSearchParams(globalThis.window.location.search).get("sku");
    if (!sku?.trim()) {
      setProduct(null);
      setProductError(false);
      setActivePositionCode(null);
      return;
    }
    setProductError(false);
    Promise.all([
      fetch(`/api/products?sku=${encodeURIComponent(sku.trim())}`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch("/api/positions").then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([prod, positions]: [C2OProduct | null, C2OPosition[]]) => {
        setProduct(prod ?? null);
        setAllPositions(Array.isArray(positions) ? positions : []);
        let firstCode: string | null = null;
        if (prod?.allowedPositions) {
          const codes = prod.allowedPositions.split(";").map((c) => c.trim()).filter(Boolean);
          firstCode = codes[0] ?? null;
        } else {
          setActivePositionCode(null);
        }
        const typeParam = new URLSearchParams(globalThis.window?.location?.search ?? "").get("type")?.trim().toLowerCase();
        if ((typeParam === "print" || typeParam === "print_1colour" || typeParam === "embroidery") && firstCode) {
          setTypeByPosition((prev) => ({ ...prev, [firstCode!]: typeParam }));
        }
      })
      .catch(() => {
        setProduct(null);
        setProductError(true);
      });
  }, []);

  // Init Fabric canvas when dimensions and container exist and current position has a type
  useEffect(() => {
    if (mode !== "edit") return;
    const position = activePosition;
    if (!containerRef.current || !position || !hasTypeForCurrentPosition) return;
    const positionCode = position.code;
    let disposed = false;
    const w = Math.round(canvasWidth);
    const h = Math.round(canvasHeight);
    async function init() {
      const fabric = await import("fabric");
      if (disposed) return;
      const el = document.getElementById("product-editor-canvas");
      if (!el) return;
      fabricRef.current = fabric;
      const canvas = new fabric.Canvas("product-editor-canvas", { width: w, height: h });
      canvasRef.current = canvas as unknown as NonNullable<typeof canvasRef.current>;

      const saved = designByPosition[positionCode];
      if (saved?.json) {
        await (canvas as { loadFromJSON: (j: unknown) => Promise<unknown> }).loadFromJSON(
          saved.json
        );
        if (saved.type) {
          setTypeByPosition((prev) => ({ ...prev, [positionCode]: saved.type }));
        }
      }
      setCurrentPositionObjectCount(
        (canvas as { getObjects?: () => unknown[] }).getObjects?.()?.length ?? 0
      );
      canvas.requestRenderAll();

      // Add guide rectangle for the current position if placement is configured
      if (!position) return;
      const currentProductSlug = productSlug || "fruit-of-the-loom-premium-polo";
      const view = positionGroupToView(getPositionGroup(position.name));
      const placement = getMockupPlacement(currentProductSlug, view, position.code);
      if (placement) {
        const canvasW = canvas.getWidth();
        const canvasH = canvas.getHeight();
        const areaW = placement.widthPercent * canvasW;
        const areaH = placement.heightPercent * canvasH;
        const centerX = placement.xPercent * canvasW;
        const centerY = placement.yPercent * canvasH;
        const guide = new fabric.Rect({
          left: centerX - areaW / 2,
          top: centerY - areaH / 2,
          width: areaW,
          height: areaH,
          fill: "rgba(0,0,0,0)",
          stroke: "#14b8a6",
          strokeWidth: 2,
          strokeDashArray: [6, 4],
          selectable: false,
          evented: false,
        });
        guideRef.current = guide;
        canvas.add(guide);
        (guide as unknown as { sendToBack: () => void }).sendToBack();
      }

      const pushUndo = () => {
        const json = safeCanvasToJSON(canvas);
        if (json != null) setUndoStack((prev) => [...prev.slice(-49), json]);
        setRedoStack([]);
        setCurrentPositionObjectCount(
          (canvas as { getObjects?: () => unknown[] }).getObjects?.()?.length ?? 0
        );
      };
      canvas.on("object:modified", pushUndo);

      if (!disposed) canvas.requestRenderAll();
    }
    init();
    return () => {
      disposed = true;
      if (canvasRef.current) {
        const json = safeCanvasToJSON(canvasRef.current);
        if (json != null) setDesignByPosition((prev) => {
          const existing = prev[positionCode];
          const type = existing?.type ?? activePositionType ?? "print";
          return {
            ...prev,
            [positionCode]: {
              ...existing,
              json,
              type,
            },
          };
        });
        if (guideRef.current && (canvasRef.current as any)) {
          (canvasRef.current as any).remove(guideRef.current as any);
          guideRef.current = null;
        }
        canvasRef.current.dispose();
        canvasRef.current = null;
      }
      fabricRef.current = null;
    };
  }, [
    activePosition?.code,
    canvasWidth,
    canvasHeight,
    hasTypeForCurrentPosition,
    designByPosition,
    activePositionType,
    mode,
  ]);

  // When switching position, persist current canvas to designByPosition before effect runs
  const setPositionType = useCallback((code: string, type: "print" | "print_1colour" | "embroidery") => {
    setTypeByPosition((prev) => ({ ...prev, [code]: type }));
  }, []);

  const switchPosition = useCallback(
    (code: string) => {
      const canvas = canvasRef.current;
      const current = activePositionCode;
      if (canvas && current) {
        const json = safeCanvasToJSON(canvas);
        if (json != null) setDesignByPosition((prev) => {
          const existing = prev[current];
          const type = existing?.type ?? typeByPosition[current] ?? "print";
          return {
            ...prev,
            [current]: {
              ...existing,
              json,
              type,
            },
          };
        });
      }
      setActivePositionCode(code);
      setUndoStack([]);
      setRedoStack([]);
    },
    [activePositionCode, typeByPosition]
  );

  const addText = useCallback(() => {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    if (!canvas || !fabric) return;
    // Default area is the whole canvas; if we have a placement for the active position, use it.
    let areaW = canvas.getWidth();
    let areaH = canvas.getHeight();
    let areaCenterX = areaW / 2;
    let areaCenterY = areaH / 2;

    const active = activePosition;
    if (active) {
      const currentProductSlug = productSlug || "fruit-of-the-loom-premium-polo";
      const view = positionGroupToView(getPositionGroup(active.name));
      const placement = getMockupPlacement(currentProductSlug, view, active.code);
      if (placement) {
        areaW = placement.widthPercent * canvas.getWidth();
        areaH = placement.heightPercent * canvas.getHeight();
        areaCenterX = placement.xPercent * canvas.getWidth();
        areaCenterY = placement.yPercent * canvas.getHeight();
      }
    }

    const text = new fabric.Textbox("Text", {
      originX: "center",
      originY: "center",
      left: areaCenterX,
      top: areaCenterY,
      width: Math.min(200, areaW * 0.9),
      fontSize: 20,
    });
    canvas.add(text);
    canvas.requestRenderAll();
    const json = safeCanvasToJSON(canvas);
    if (json != null) setUndoStack((prev) => [...prev.slice(-49), json]);
    setRedoStack([]);
  }, []);

  const uploadImage = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvasRef.current || !fabricRef.current) return;
    const url = URL.createObjectURL(file);
    fabricRef.current.FabricImage.fromURL(url)
      .then((img: any) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Default area is the whole canvas; if we have a placement for the active position, use it.
        let areaW = canvas.getWidth();
        let areaH = canvas.getHeight();
        let areaCenterX = areaW / 2;
        let areaCenterY = areaH / 2;

        const active = activePosition;
        if (active) {
          const currentProductSlug = productSlug || "fruit-of-the-loom-premium-polo";
          const view = positionGroupToView(getPositionGroup(active.name));
          const placement = getMockupPlacement(currentProductSlug, view, active.code);
          if (placement) {
            areaW = placement.widthPercent * canvas.getWidth();
            areaH = placement.heightPercent * canvas.getHeight();
            areaCenterX = placement.xPercent * canvas.getWidth();
            areaCenterY = placement.yPercent * canvas.getHeight();
          }
        }

        const imgW = img.width || 1;
        const imgH = img.height || 1;
        const scale = Math.min(areaW / imgW, areaH / imgH, 1); // only scale down, never up
        img.scale(scale);
        img.set({
          originX: "center",
          originY: "center",
          left: areaCenterX,
          top: areaCenterY,
        });

        canvas.add(img);
        canvas.requestRenderAll();
        const json = safeCanvasToJSON(canvas);
        if (json != null) setUndoStack((prev) => [...prev.slice(-49), json]);
        setRedoStack([]);
      })
      .catch(() => setSaveMessage({ type: "error", text: "Failed to load image" }))
      .finally(() => URL.revokeObjectURL(url));
    e.target.value = "";
  }, [activePosition, productSlug]);

  const undo = useCallback(() => {
    const canvas = canvasRef.current;
    const prev = undoStack.at(-1);
    if (!canvas || undoStack.length === 0 || prev === undefined) return;
    const json = safeCanvasToJSON(canvas);
    if (json != null) setRedoStack((r) => [...r, json]);
    setUndoStack((u) => u.slice(0, -1));
    canvas.loadFromJSON(prev).then(() => {
      canvas.requestRenderAll();
    });
  }, [undoStack]);

  const redo = useCallback(() => {
    const canvas = canvasRef.current;
    const next = redoStack.at(-1);
    if (!canvas || redoStack.length === 0 || next === undefined) return;
    const json = safeCanvasToJSON(canvas);
    if (json != null) setUndoStack((u) => [...u, json]);
    setRedoStack((r) => r.slice(0, -1));
    canvas.loadFromJSON(next).then(() => {
      canvas.requestRenderAll();
    });
  }, [redoStack]);

  const saveDesign = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || !activePositionCode) return;
    const json = safeCanvasToJSON(canvas);
    if (json == null) {
      setSaveMessage({ type: "error", text: "Failed to save design" });
      return;
    }
    setSaveMessage(null);
    try {
      const body: {
        design_json: unknown;
        product_id?: string;
        position_code?: string;
        customisation_type?: string;
      } = {
        design_json: json,
      };
      if (product?.sku) body.position_code = activePositionCode;
      if (activePositionType) body.customisation_type = activePositionType;
      const res = await fetch("/api/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && res.status === 201) {
        setSaveMessage({
          type: "success",
          text: data.id ? `Design saved (${data.id})` : "Design saved",
        });
      } else {
        setSaveMessage({
          type: "error",
          text: (data.error as string) || "Failed to save design",
        });
      }
    } catch {
      setSaveMessage({ type: "error", text: "Failed to save design" });
    }
  }, [activePositionCode, product?.sku, activePositionType]);

  let backHref = "/";
  if (product?.sku) {
    backHref = `/product/sku/${encodeURIComponent(product.sku)}`;
  }
  const canEdit =
    mode === "edit" &&
    product &&
    allowedPositions.length > 0 &&
    hasTypeForCurrentPosition;
  const canAddContent = canEdit && !blockAddOnThisPosition;

  const handleUploadClick = useCallback(() => {
    if (!hasTypeForCurrentPosition) {
      setSaveMessage({ type: "error", text: "Choose Print or Embroidery first." });
      return;
    }
    fileInputRef.current?.click();
  }, [hasTypeForCurrentPosition]);

  const handleAddTextClick = useCallback(() => {
    if (!hasTypeForCurrentPosition) {
      setSaveMessage({ type: "error", text: "Choose Print or Embroidery first." });
      return;
    }
    addText();
  }, [addText, hasTypeForCurrentPosition]);

  const handlePanMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only start panning on left-button drag on the wrapper itself (not on inner controls/objects)
      if (e.button !== 0 || e.target !== e.currentTarget) return;
      panStateRef.current = {
        dragging: true,
        startX: e.clientX,
        startY: e.clientY,
        origX: panX,
        origY: panY,
      };
    },
    [panX, panY]
  );

  const handlePanMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!panStateRef.current.dragging) return;
    const dx = e.clientX - panStateRef.current.startX;
    const dy = e.clientY - panStateRef.current.startY;
    setPanX(panStateRef.current.origX + dx);
    setPanY(panStateRef.current.origY + dy);
  }, []);

  const handlePanMouseUp = useCallback(() => {
    panStateRef.current.dragging = false;
  }, []);

  const handleToggleMode = useCallback(() => {
    if (mode === "edit") {
      const canvas = canvasRef.current;
      if (canvas && activePositionCode) {
        try {
          const dataUrl = (canvas as unknown as { toDataURL: (opts?: unknown) => string }).toDataURL({
            format: "png",
            multiplier: 2,
          });
          const json = safeCanvasToJSON(canvas);
          setDesignByPosition((prev) => {
            const existing = prev[activePositionCode];
            const type = existing?.type ?? activePositionType ?? "print";
            return {
              ...prev,
              [activePositionCode]: {
                ...existing,
                json: existing?.json ?? json ?? undefined,
                type,
                previewPng: dataUrl,
              },
            };
          });
        } catch {
          // ignore preview export errors
        }
      }
      setMode("preview");
    } else {
      setMode("edit");
    }
  }, [mode, activePositionCode, activePositionType]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-neutral-100">
      {/* Top bar */}
      <header className="flex shrink-0 items-center justify-between border-b border-neutral-300 px-3 py-2">
        <div className="flex items-center gap-2">
          <Link
            href={backHref}
            className="rounded px-2 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-200"
          >
            Back
          </Link>
          <button
            type="button"
            onClick={undo}
            disabled={undoStack.length === 0 || !canEdit}
            className="rounded px-2 py-1 text-sm disabled:opacity-50"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={redoStack.length === 0 || !canEdit}
            className="rounded px-2 py-1 text-sm disabled:opacity-50"
          >
            Redo
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMode}
            className="rounded px-2 py-1 text-sm"
          >
            {mode === "preview" ? "Back to edit" : "Preview"}
          </button>
          <Link
            href={backHref}
            className="rounded px-2 py-1 text-sm font-medium text-neutral-700"
          >
            Close
          </Link>
        </div>
      </header>

      {/* Main: positions panel (left) + editor (toolbar + center) */}
      <div className="flex min-h-0 flex-1">
        {/* Left-side positions panel: always visible; does not overlay editor */}
        <div
          className="flex w-[240px] shrink-0 flex-col border-r border-neutral-300 bg-white"
          role="region"
          aria-label="Print positions"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 px-3 py-2">
            <h2 className="text-xs font-semibold text-neutral-900">
              Print positions
            </h2>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {POSITION_GROUP_ORDER.map((group) => {
              const inGroup = allowedPositions.filter((p) => getPositionGroup(p.name) === group);
              if (inGroup.length === 0) return null;
              return (
                <div key={group} className="mb-3">
                  <h3 className="mb-1 px-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-500">
                    {group}
                  </h3>
                  <div className="grid grid-cols-2 gap-1.5">
                    {inGroup.map((p) => {
                      const isSelected = activePositionCode === p.code;
                      const isPopular = POPULAR_POSITION_CODES.includes(p.code);
                      return (
                        <PositionCard
                          key={p.code}
                          code={p.code}
                          name={p.name}
                          isSelected={isSelected}
                          isPopular={isPopular}
                          onSelect={() => switchPosition(p.code)}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-px shrink-0 bg-neutral-200" aria-hidden />
        {/* Editor: left toolbar + center canvas (edit) or preview mockup */}
        <div className="flex min-h-0 min-w-0 flex-1">
          {/* Left toolbar */}
          <aside
            className={`flex w-14 shrink-0 flex-col items-center gap-2 border-r border-neutral-300 bg-neutral-50 py-3 ${
              mode === "preview" ? "invisible" : ""
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={uploadImage}
            />
            <button
              type="button"
              onClick={handleUploadClick}
              disabled={blockAddOnThisPosition && hasTypeForCurrentPosition}
              className="flex flex-col items-center gap-0.5 text-xs disabled:opacity-50"
            >
              <span className="rounded bg-neutral-200 px-2 py-1.5">Upload</span>
            </button>
            <button
              type="button"
              onClick={handleAddTextClick}
              disabled={blockAddOnThisPosition && hasTypeForCurrentPosition}
              className="flex flex-col items-center gap-0.5 text-xs disabled:opacity-50"
            >
              <span className="rounded bg-neutral-200 px-2 py-1.5">Add text</span>
            </button>
          </aside>

          {/* Center: canvas workspace + right-side live mockup preview */}
          <main className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden p-4">
          {productError && (
            <p className="text-red-600">Product not found for this SKU.</p>
          )}
          {blockAddOnThisPosition && product && hasTypeForCurrentPosition && (
            <p className="text-sm text-amber-700">
              Maximum 3 print positions per item. Remove or clear a design from another position to add here.
            </p>
          )}
          {!productError && !product && (
            <p className="text-neutral-600">Add ?sku=... to the URL to load a product.</p>
          )}
          {/* Decoration type selector for the active position (edit mode only) */}
          {mode === "edit" &&
            product &&
            allowedPositions.length > 0 &&
            activePositionCode &&
            decorationOptions.length > 0 && (
            <div className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 items-center justify-center gap-3 rounded-full border border-neutral-200 bg-white/90 px-4 py-2 shadow-sm">
              <span className="text-xs font-medium text-neutral-700">
                Decoration type:
              </span>
              {decorationOptions.map(({ type, label }) => {
                const isActive = activePositionType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPositionType(activePositionCode, type)}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      isActive
                        ? "border-teal-600 bg-teal-50 text-teal-700"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
          {/* Edit mode: when position selected, show central canvas */}
          {mode === "edit" &&
            product &&
            allowedPositions.length > 0 &&
            activePositionCode && (
            <div ref={containerRef} className="flex w-full flex-1 items-center justify-center overflow-hidden">
              {hasTypeForCurrentPosition ? (
                <div
                  className="relative"
                  style={{
                    transform: `translate(${panX}px, ${panY}px) scale(${zoom / 100})`,
                    transformOrigin: "center center",
                    cursor: panStateRef.current.dragging ? "grabbing" : "grab",
                  }}
                  onMouseDown={handlePanMouseDown}
                  onMouseMove={handlePanMouseMove}
                  onMouseUp={handlePanMouseUp}
                  onMouseLeave={handlePanMouseUp}
                >
                  <div
                    className="border border-neutral-400 bg-white"
                    style={{
                      width: Math.round(canvasWidth),
                      height: Math.round(canvasHeight),
                    }}
                  >
                    <canvas key={activePositionCode} id="product-editor-canvas" />
                  </div>
                </div>
              ) : (
                <div className="max-w-xs rounded-lg border-2 border-dashed border-neutral-400 bg-neutral-100 px-6 py-8 text-center">
                  <p className="text-sm text-neutral-600">
                    Choose Print or Embroidery at the top before adding text or images.
                  </p>
                </div>
              )}
            </div>
          )}
          {/* Edit mode: when product and positions are loaded but no position selected yet: show guidance placeholder */}
          {mode === "edit" &&
            product &&
            allowedPositions.length > 0 &&
            !activePositionCode && (
            <div className="flex flex-1 items-center justify-center">
              <div className="max-w-md rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 px-8 py-10 text-center">
                <h2 className="text-lg font-semibold text-neutral-900">
                  Choose a print position
                </h2>
                <p className="mt-2 text-sm text-neutral-600">
                  Select a position on the left (e.g. Left Chest, Centre Back) to start designing.
                </p>
              </div>
            </div>
          )}

          {/* Preview mode: mockup with design overlay */}
          {mode === "preview" &&
            product &&
            allowedPositions.length > 0 &&
            (
              <PreviewMockup
                productSlug={productSlug || "fruit-of-the-loom-premium-polo"}
                colorSlug={colorSlug || BASE_MOCKUP_COLOR_SLUG}
                productName={product.productName}
                productImageUrl={product.imageUrl}
                allowedPositions={allowedPositions}
                designByPosition={designByPosition}
              />
            )}
          {mode === "preview" &&
            product &&
            allowedPositions.length > 0 &&
            !entriesWithPreview(designByPosition).length && (
              <div className="flex flex-1 items-center justify-center">
                <div className="max-w-md rounded-lg border border-neutral-300 bg-white px-6 py-8 text-center">
                  <p className="text-sm text-neutral-700">
                    Add some content in Edit mode and save a preview for at least one position to see it on the product.
                  </p>
                </div>
              </div>
            )}
        </main>
        </div>
      </div>
      {/* Bottom bar: Zoom left, Save right */}
      <footer className="flex shrink-0 items-center border-t border-neutral-300 px-3 py-2">
        <div className="flex flex-1 items-center justify-start gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(25, z - 25))}
            className="rounded px-2 py-1 text-sm"
          >
            Zoom out
          </button>
          <span className="min-w-[3rem] text-sm">{zoom}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(200, z + 25))}
            className="rounded px-2 py-1 text-sm"
          >
            Zoom in
          </button>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
          {saveMessage && (
            <span
              className={
                saveMessage.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {saveMessage.text}
            </span>
          )}
          <button
            type="button"
            onClick={saveDesign}
            disabled={
              mode !== "edit" ||
              !activePositionCode ||
              !hasTypeForCurrentPosition
            }
            className="rounded bg-teal-600 px-3 py-1.5 text-sm text-white hover:bg-teal-500 disabled:opacity-50"
          >
            Save design
          </button>
        </div>
      </footer>
    </div>
  );
}

function entriesWithPreview(
  designByPosition: Record<string, PositionDesignState | undefined>
) {
  return Object.entries(designByPosition).filter(
    ([, state]) => !!state?.previewPng
  );
}
