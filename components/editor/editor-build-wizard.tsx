"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudArrowUpIcon,
  DocumentTextIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { PhotoIcon } from "@heroicons/react/24/solid";
import {
  dataUrlToBlob,
  getCroppedCanvas,
  getImageQualityAtWidth,
  getOptimalWidthForDpi,
  padImageToSquare,
  resizeDataUrlToFitMaxBytes,
  rotateImageDataUrl,
  urlToDataUrl,
} from "lib/editor/crop-utils";
import { getSlotState } from "lib/editor/build-state";
import { pdfFirstPageToDataUrl } from "lib/editor/pdf-to-image";
import { type BuildState } from "lib/editor/build-state";
import {
  getMockupImagePath,
  toColorSlug,
  type MockupView,
} from "lib/editor/mockups";
import { getMockupPlacement } from "lib/editor/placements";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import ReactCrop, { type Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

const MAX_FILE_SIZE_BYTES = 200 * 1024 * 1024; // 200 MB
const FILE_TYPES =
  "Jpg, Jpeg, Gif, Bmp, Ai, Eps, Ps, Pdf, Png, Psd, Svg, Tiff, Tif";
const ACCEPT_ATTR =
  ".jpg,.jpeg,.gif,.bmp,.ai,.eps,.ps,.pdf,.png,.psd,.svg,.tiff,.tif";

const ALLOWED_EXTENSIONS = [
  "jpg", "jpeg", "gif", "bmp", "ai", "eps", "ps", "pdf", "png", "psd", "svg", "tiff", "tif",
] as const;

function isAllowedFileExtension(fileName: string): boolean {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  return (ALLOWED_EXTENSIONS as readonly string[]).includes(ext);
}

/** Image path for a position code. One image per code in public/editor/positions/ (e.g. 5.jpg). */
function positionImageSrc(code: string): string {
  return `/editor/positions/${code}.jpg`;
}

type PositionGroup = "Front" | "Back" | "Sides" | "Other";

/** Group C2O position by name for the positions panel (Front / Back / Sides / Other). */
function getPositionGroup(name: string): PositionGroup {
  const n = name.toLowerCase();
  if (n.includes("back") || n.includes("shoulder blade")) return "Back";
  // All sleeves into a single Sides group
  if (n.includes("sleeve")) return "Sides";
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
  ) {
    return "Front";
  }
  return "Other";
}

const POSITION_GROUP_ORDER: PositionGroup[] = ["Front", "Back", "Sides", "Other"];

/** Map position name to mockup view for auto-switching when position is selected. */
function getMockupViewForPosition(name: string): MockupView {
  const n = name.toLowerCase();
  if (n.includes("back") || n.includes("shoulder blade")) return "back";
  if (n.includes("left sleeve") || (n.includes("sleeve") && n.includes("left")))
    return "left";
  if (n.includes("right sleeve") || (n.includes("sleeve") && n.includes("right")))
    return "right";
  return "front";
}

type Position = {
  code: string;
  name: string;
  maxPrintWidthCm?: number;
  maxEmbroideryWidthCm?: number;
};

type Product = {
  productName: string;
  sku: string;
  imageUrl: string;
  allowedPositions: string;
  allowedCustomisations?: string[];
} | null;

export function EditorBuildWizard({
  lineIdOrSku,
  sku,
  productSlug,
  color,
  slot,
  product,
  allowedPositions,
}: {
  lineIdOrSku: string;
  sku: string;
  productSlug: string;
  color: string;
  slot: string;
  product: Product;
  allowedPositions: Position[];
}) {
  const router = useRouter();
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [qualityModalConfirmed, setQualityModalConfirmed] = useState(false);
  // Initialize from localStorage for editing, or empty for new customisation
  const [buildState, setBuildState] = useState<BuildState>(() => {
    const stored = getSlotState(lineIdOrSku, slot);
    return stored ?? {};
  });

  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [hoverInfo, setHoverInfo] = useState<"print" | "embroidery" | null>(null);
  const [mockupView, setMockupView] = useState<MockupView>("front");
  const [mockupImgError, setMockupImgError] = useState(false);
  const [mockupFallbackAttempted, setMockupFallbackAttempted] = useState(false);
  const [expertTipExpanded, setExpertTipExpanded] = useState(true);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [crop, setCrop] = useState<Crop>();
  const [cropPopupOpen, setCropPopupOpen] = useState(false);
  const [paddedCropImage, setPaddedCropImage] = useState<{
    dataUrl: string;
    size: number;
    contentX: number;
    contentY: number;
    contentWidth: number;
    contentHeight: number;
  } | null>(null);
  const [rotation, setRotation] = useState(0);
  const [displayDataUrl, setDisplayDataUrl] = useState<string | null>(null);
  const [imageNaturalSize, setImageNaturalSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const stepRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cropImgRef = useRef<HTMLImageElement | null>(null);
  const lastCropRef = useRef<Crop | null>(null);

  // Reset mockup fallback when color or view changes
  useEffect(() => {
    setMockupImgError(false);
    setMockupFallbackAttempted(false);
  }, [color, mockupView]);

  // Smooth scroll when step expands
  useEffect(() => {
    if (expandedStep !== null) {
      const stepElement = stepRefs.current[expandedStep];
      if (stepElement) {
        setTimeout(() => {
          stepElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      }
    }
  }, [expandedStep]);

  // Initialize step5 when step 4 (Customisation Details) is expanded and we have preview but no step5 yet
  const hasPreview =
    buildState.step4?.previewPng || buildState.step4?.previewPngUrl;
  useEffect(() => {
    if (expandedStep === 4 && hasPreview && !buildState.step5) {
      const pos = buildState.step3
        ? allowedPositions.find((p) => p.code === buildState.step3)
        : null;
      const maxCm =
        buildState.step2 === "embroidery"
          ? 25
          : (pos?.maxPrintWidthCm ?? 30);
      const recommended =
        buildState.step2 === "embroidery"
          ? 18
          : Math.max(1, Math.round(maxCm * (25 / 30)));
      setBuildState((prev) => ({
        ...prev,
        step5: {
          widthCm: recommended,
          customisationName: prev.step4?.originalFileName ?? "design",
        },
      }));
    }
  }, [
    expandedStep,
    hasPreview,
    buildState.step5,
    buildState.step3,
    buildState.step2,
    allowedPositions,
  ]);

  // Compute displayed image (rotated) for crop UI
  // Use originalDataUrl when available; otherwise load from previewPngUrl or previewPng (existing design)
  const originalDataUrl = buildState.step4?.originalDataUrl;
  const previewPngUrl = buildState.step4?.previewPngUrl;
  const previewPng = buildState.step4?.previewPng;

  useEffect(() => {
    const source = originalDataUrl ?? previewPng ?? null;
    if (source) {
      if (rotation === 0) {
        setDisplayDataUrl(source);
        const img = new Image();
        img.onload = () =>
          setImageNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
        img.src = source;
        return;
      }
      rotateImageDataUrl(source, rotation).then((url) => {
        setDisplayDataUrl(url);
        const img = new Image();
        img.onload = () =>
          setImageNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
        img.src = url;
      });
      return;
    }
    if (previewPngUrl) {
      urlToDataUrl(previewPngUrl)
        .then(async (dataUrl) => {
          const base64Part = dataUrl.includes(",") ? dataUrl.split(",")[1] ?? "" : dataUrl;
          const resized =
            (base64Part.length * 3) / 4 > 4 * 1024 * 1024
              ? await resizeDataUrlToFitMaxBytes(dataUrl, 4 * 1024 * 1024)
              : dataUrl;
          if (rotation === 0) {
            setDisplayDataUrl(resized);
            const img = new Image();
            img.onload = () =>
              setImageNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
            img.src = resized;
            return;
          }
          return rotateImageDataUrl(resized, rotation).then((url) => {
            setDisplayDataUrl(url);
            const img = new Image();
            img.onload = () =>
              setImageNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
            img.src = url;
          });
        })
        .catch(() => {
          setDisplayDataUrl(null);
          setImageNaturalSize(null);
        });
      return;
    }
    setDisplayDataUrl(null);
    setImageNaturalSize(null);
  }, [originalDataUrl, previewPngUrl, previewPng, rotation]);

  // Default crop when image is loaded (for users who skip the crop popup)
  useEffect(() => {
    if (displayDataUrl && imageNaturalSize && !crop) {
      setCrop({ unit: "%", x: 0, y: 0, width: 100, height: 100 });
      lastCropRef.current = {
        unit: "%",
        x: 0,
        y: 0,
        width: 100,
        height: 100,
      };
    }
  }, [displayDataUrl, imageNaturalSize, crop]);

  const handleStep1Select = (choice: "print" | "print_1colour" | "embroidery") => {
    setBuildState((prev) => ({ ...prev, step2: choice }));
    setExpandedStep(2);
  };

  const handleStep2Select = (positionCode: string) => {
    const position = allowedPositions.find((p) => p.code === positionCode);
    if (position) {
      setMockupView(getMockupViewForPosition(position.name));
    }
    setBuildState((prev) => ({ ...prev, step3: positionCode }));
  };


  const [isProcessingFile, setIsProcessingFile] = useState(false);

  const handleFileSelect = useCallback(
    async (file: File) => {
      setUploadError(null);
      if (!isAllowedFileExtension(file.name)) {
        setUploadError(
          `Unsupported file format. Accepted: ${FILE_TYPES}`
        );
        return;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError("File exceeds 200 MB limit.");
        return;
      }
      const baseName = file.name.replace(/\.[^/.]+$/, "") || "design";
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

      if (isPdf) {
        setIsProcessingFile(true);
        try {
          let dataUrl = await pdfFirstPageToDataUrl(file);
          const base64Part = dataUrl.includes(",") ? dataUrl.split(",")[1] ?? "" : dataUrl;
          if ((base64Part.length * 3) / 4 > 4 * 1024 * 1024) {
            dataUrl = await resizeDataUrlToFitMaxBytes(dataUrl, 4 * 1024 * 1024);
          }
          setBuildState((prev) => ({
            ...prev,
            step4: {
              ...prev.step4,
              originalDataUrl: dataUrl,
              originalFileName: baseName,
            },
          }));
          setRotation(0);
          setCrop(undefined);
        } catch (err) {
          setUploadError(
            "Failed to load PDF. Try converting to PNG or JPG for best results."
          );
        } finally {
          setIsProcessingFile(false);
        }
        return;
      }

      const reader = new FileReader();
      reader.onload = async () => {
        let dataUrl = reader.result as string;
        const base64Part = dataUrl.includes(",") ? dataUrl.split(",")[1] ?? "" : dataUrl;
        if ((base64Part.length * 3) / 4 > 4 * 1024 * 1024) {
          dataUrl = await resizeDataUrlToFitMaxBytes(dataUrl, 4 * 1024 * 1024);
        }
        setBuildState((prev) => ({
          ...prev,
          step4: {
            ...prev.step4,
            originalDataUrl: dataUrl,
            originalFileName: baseName,
          },
        }));
        setRotation(0);
        setCrop(undefined);
      };
      reader.readAsDataURL(file);
    },
    []
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect]
  );

  const handleChangeImage = useCallback(() => {
    setBuildState((prev) => {
      const { step4, ...rest } = prev;
      return { ...rest };
    });
    setCrop(undefined);
    setCropPopupOpen(false);
    setPaddedCropImage(null);
    setRotation(0);
    setDisplayDataUrl(null);
    setImageNaturalSize(null);
  }, []);

  // Load padded square image when crop popup opens (use crop version when it exists)
  useEffect(() => {
    if (!cropPopupOpen) {
      setPaddedCropImage(null);
      return;
    }
    let cancelled = false;
    const getSource = async (): Promise<string | null> => {
      if (buildState.step4?.previewPng) return buildState.step4.previewPng;
      if (buildState.step4?.previewPngUrl)
        return urlToDataUrl(buildState.step4.previewPngUrl);
      return displayDataUrl;
    };
    getSource().then((source) => {
      if (cancelled || !source) {
        if (!cancelled) setPaddedCropImage(null);
        return;
      }
      padImageToSquare(source).then((padded) => {
        if (!cancelled) {
          setPaddedCropImage(padded);
          const contentCrop = {
            unit: "%" as const,
            x: (padded.contentX / padded.size) * 100,
            y: (padded.contentY / padded.size) * 100,
            width: (padded.contentWidth / padded.size) * 100,
            height: (padded.contentHeight / padded.size) * 100,
          };
          setCrop(contentCrop);
          lastCropRef.current = contentCrop;
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, [
    cropPopupOpen,
    displayDataUrl,
    buildState.step4?.previewPng,
    buildState.step4?.previewPngUrl,
  ]);

  const handleResetCrop = useCallback(() => {
    setCrop({ unit: "%", x: 0, y: 0, width: 100, height: 100 });
    setBuildState((prev) => ({
      ...prev,
      step4: prev.step4
        ? {
            ...prev.step4,
            previewPng: undefined,
            previewPngUrl: undefined,
            previewPngWidth: undefined,
            previewPngHeight: undefined,
          }
        : prev.step4,
    }));
  }, []);

  const handleRotateLeft = useCallback(async () => {
    const cropSource =
      buildState.step4?.previewPng ?? buildState.step4?.previewPngUrl;
    if (cropSource) {
      const dataUrl =
        typeof cropSource === "string" && cropSource.startsWith("data:")
          ? cropSource
          : await urlToDataUrl(cropSource);
      let rotated = await rotateImageDataUrl(dataUrl, -90);
      const base64Part = rotated.includes(",") ? rotated.split(",")[1] ?? "" : rotated;
      if ((base64Part.length * 3) / 4 > 4 * 1024 * 1024) {
        rotated = await resizeDataUrlToFitMaxBytes(rotated, 4 * 1024 * 1024);
      }
      const pw = buildState.step4?.previewPngWidth ?? 0;
      const ph = buildState.step4?.previewPngHeight ?? 0;
      setBuildState((prev) => ({
        ...prev,
        step4: prev.step4
          ? {
              ...prev.step4,
              previewPng: rotated,
              previewPngUrl: undefined,
              previewPngWidth: ph,
              previewPngHeight: pw,
            }
          : prev.step4,
      }));
      setCrop(undefined);
      setPaddedCropImage(null);
      return;
    }
    setRotation((r) => (r - 90 + 360) % 360);
    setCrop(undefined);
  }, [buildState.step4?.previewPng, buildState.step4?.previewPngUrl, buildState.step4?.previewPngWidth, buildState.step4?.previewPngHeight]);

  const handleRotateRight = useCallback(async () => {
    const cropSource =
      buildState.step4?.previewPng ?? buildState.step4?.previewPngUrl;
    if (cropSource) {
      const dataUrl =
        typeof cropSource === "string" && cropSource.startsWith("data:")
          ? cropSource
          : await urlToDataUrl(cropSource);
      let rotated = await rotateImageDataUrl(dataUrl, 90);
      const base64Part = rotated.includes(",") ? rotated.split(",")[1] ?? "" : rotated;
      if ((base64Part.length * 3) / 4 > 4 * 1024 * 1024) {
        rotated = await resizeDataUrlToFitMaxBytes(rotated, 4 * 1024 * 1024);
      }
      const pw = buildState.step4?.previewPngWidth ?? 0;
      const ph = buildState.step4?.previewPngHeight ?? 0;
      setBuildState((prev) => ({
        ...prev,
        step4: prev.step4
          ? {
              ...prev.step4,
              previewPng: rotated,
              previewPngUrl: undefined,
              previewPngWidth: ph,
              previewPngHeight: pw,
            }
          : prev.step4,
      }));
      setCrop(undefined);
      setPaddedCropImage(null);
      return;
    }
    setRotation((r) => (r + 90) % 360);
    setCrop(undefined);
  }, [buildState.step4?.previewPng, buildState.step4?.previewPngUrl, buildState.step4?.previewPngWidth, buildState.step4?.previewPngHeight]);

  const handleSaveImage = useCallback(async () => {
    const orig = buildState.step4?.originalDataUrl;
    const cropToUse =
      paddedCropImage && lastCropRef.current
        ? lastCropRef.current
        : crop;
    if (!orig || !cropToUse) return;

    const sourceUrl = paddedCropImage?.dataUrl ?? displayDataUrl;
    const sourceW = paddedCropImage ? paddedCropImage.size : imageNaturalSize?.width ?? 0;
    const sourceH = paddedCropImage ? paddedCropImage.size : imageNaturalSize?.height ?? 0;
    if (!sourceUrl || !sourceW || !sourceH) return;

    let result = await getCroppedCanvas(sourceUrl, cropToUse, sourceW, sourceH);
    // Resize if over 4 MB – prevents "Invalid string length" when state is logged (DevTools, etc.)
    const base64Part = result.includes(",") ? result.split(",")[1] ?? "" : result;
    if ((base64Part.length * 3) / 4 > 4 * 1024 * 1024) {
      result = await resizeDataUrlToFitMaxBytes(result, 4 * 1024 * 1024);
    }
    const pxW =
      cropToUse.unit === "px"
        ? cropToUse.width
        : (cropToUse.width / 100) * sourceW;
    const pxH =
      cropToUse.unit === "px"
        ? cropToUse.height
        : (cropToUse.height / 100) * sourceH;
    setBuildState((prev) => ({
      ...prev,
      step4: {
        ...prev.step4,
        originalDataUrl: orig,
        originalFileName: prev.step4?.originalFileName,
        previewPng: result,
        previewPngWidth: Math.round(pxW),
        previewPngHeight: Math.round(pxH),
      },
    }));
  }, [
    buildState.step4?.originalDataUrl,
    crop,
    displayDataUrl,
    imageNaturalSize,
    paddedCropImage,
  ]);

  // step1 = Print/Embroidery, step2 = Position, step3 = Upload (preview), step4 = Customisation Details
  const step1Completed = !!buildState.step2;
  const step2Completed = !!buildState.step3;
  const step3Completed =
    !!buildState.step4?.previewPng || !!buildState.step4?.previewPngUrl;

  const colorSlug = toColorSlug(color);
  const mockupSlug = productSlug || "fruit-of-the-loom-premium-polo";
  const effectiveColorSlug =
    mockupFallbackAttempted && colorSlug !== "white" ? "white" : colorSlug;
  const mockupSrc = getMockupImagePath(mockupSlug, effectiveColorSlug, mockupView);
  const placement = buildState.step3
    ? getMockupPlacement(mockupSlug, mockupView, buildState.step3)
    : null;

  const designImageUrl =
    buildState.step4?.previewPngUrl ??
    buildState.step4?.previewPng ??
    displayDataUrl ??
    buildState.step4?.originalDataUrl;

  const selectedPosition = buildState.step3
    ? allowedPositions.find((p) => p.code === buildState.step3)
    : null;
  const maxWidthCm =
    buildState.step2 === "embroidery"
      ? 25
      : (selectedPosition?.maxPrintWidthCm ?? 30);
  const recommendedWidth =
    buildState.step2 === "embroidery"
      ? 18
      : Math.max(1, Math.round(maxWidthCm * (25 / 30)));
  const widthCm = buildState.step5?.widthCm ?? recommendedWidth;
  const scaleRef =
    buildState.step2 === "embroidery" ? maxWidthCm : recommendedWidth;
  const designScale = widthCm / scaleRef;

  const canOpenStep = (step: number) => {
    if (step === 1) return true;
    if (step === 2) return step1Completed;
    if (step === 3) return step1Completed && step2Completed;
    if (step === 4) return step1Completed && step2Completed && step3Completed;
    return false;
  };

  const toggleStep = (step: number) => {
    if (!canOpenStep(step)) {
      toast("Please complete the previous sections first.");
      return;
    }
    setExpandedStep((current) => (current === step ? null : step));
  };

  const performSave = useCallback(async () => {
      setSaveError(null);
      setSaveLoading(true);
      const validSlots = ["1", "2", "3", "4", "5", "6"];
      if (!validSlots.includes(slot)) {
        setSaveError("Cannot save – invalid slot.");
        setSaveLoading(false);
        return;
      }
      let previewPng = buildState.step4?.previewPng;
      if (!previewPng) {
        setSaveError("No preview image to save.");
        setSaveLoading(false);
        return;
      }
      // Block if over 200 MB (UI limit)
      const base64Part = previewPng.includes(",") ? previewPng.split(",")[1] ?? previewPng : previewPng;
      const estimatedBytes = (base64Part.length * 3) / 4;
      if (estimatedBytes > MAX_FILE_SIZE_BYTES) {
        setSaveError(
          "Image is too large. Reduce dimensions or quality (e.g. 300 DPI) and try again."
        );
        setSaveLoading(false);
        return;
      }
      // Resize if over 40 MB to stay under Supabase Storage limit
      if (estimatedBytes > 40 * 1024 * 1024) {
        try {
          previewPng = await resizeDataUrlToFitMaxBytes(previewPng, 40 * 1024 * 1024);
        } catch (e) {
          console.error("[performSave] resize failed:", e);
          setSaveError("Failed to prepare image. Please try again.");
          setSaveLoading(false);
          return;
        }
      }
    const step4ForApi = buildState.step4
      ? {
          originalFileName: buildState.step4.originalFileName,
          previewPngWidth: buildState.step4.previewPngWidth,
          previewPngHeight: buildState.step4.previewPngHeight,
        }
      : undefined;
    const buildStateForApi = {
      step2: buildState.step2,
      step3: buildState.step3,
      step4: step4ForApi,
      step5: buildState.step5,
    };
    try {
      const formData = new FormData();
      formData.append("file", dataUrlToBlob(previewPng), "preview.png");
      formData.append(
        "metadata",
        JSON.stringify({
          lineId: lineIdOrSku,
          sku,
          slot,
          buildState: buildStateForApi,
        })
      );
      const res = await fetch("/api/editor/upload-preview", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errMsg =
          (data?.error as string) ||
          (res.status === 413
            ? "Image is too large. Reduce dimensions or quality and try again."
            : "Failed to save. Please try again.");
        setSaveError(errMsg);
        setSaveLoading(false);
        return;
      }
      const { url, id } = data as { url: string; id: string };
      const buildStateForStorage: BuildState = {
        ...buildStateForApi,
        step4: buildState.step4
          ? {
              originalFileName: buildState.step4.originalFileName,
              previewPngUrl: url,
              previewPngWidth: buildState.step4.previewPngWidth,
              previewPngHeight: buildState.step4.previewPngHeight,
            }
          : undefined,
        designId: id,
      };
      const key = `editor-build-${lineIdOrSku}-${slot}`;
      globalThis.window?.localStorage.setItem(
        key,
        JSON.stringify(buildStateForStorage)
      );
      if (typeof globalThis.window !== "undefined") {
        globalThis.sessionStorage.setItem("editor-from-build", "1");
      }
      const params = new URLSearchParams();
      params.set("lineId", lineIdOrSku);
      if (sku) params.set("sku", sku);
      if (productSlug) params.set("productSlug", productSlug);
      if (color) params.set("color", color);
      params.set("addMoreTip", "1");
      router.push(`/editor/customisations?${params.toString()}`);
    } catch (e) {
      console.error("[performSave]", e);
      setSaveError("Failed to save. Please try again.");
    } finally {
      setSaveLoading(false);
    }
  }, [buildState, slot, lineIdOrSku, sku, productSlug, color, router]);

  function PositionCard({
    code,
    name,
    isSelected,
    onSelect,
  }: {
    code: string;
    name: string;
    isSelected: boolean;
    onSelect: () => void;
  }) {
    const [imgError, setImgError] = useState(false);
    const src = positionImageSrc(code);
    return (
      <button
        type="button"
        onClick={onSelect}
        className={`relative flex w-full max-w-[130px] flex-col items-center overflow-hidden rounded border text-left transition-colors ${
          isSelected
            ? "border-teal-600 bg-teal-50"
            : "border-neutral-200 hover:border-neutral-300"
        }`}
      >
        <div className="mx-auto h-20 w-16 bg-neutral-50">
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
        <span className="truncate px-1 py-0.5 text-center text-[11px] font-medium text-neutral-700">
          {name}
        </span>
      </button>
    );
  }

  const MOCKUP_VIEWS: { label: string; value: MockupView }[] = [
    { label: "Front", value: "front" },
    { label: "Back", value: "back" },
    { label: "Left", value: "left" },
    { label: "Right", value: "right" },
  ];

  return (
    <>
    <div className="flex flex-col gap-8 lg:flex-row">
      <div className="flex-1">
        <div className="flex flex-col gap-4">
          {/* Step 1: Print or Embroidery */}
      {(() => {
        const stepNum = 1;
        const isExpanded = expandedStep === stepNum;
        const isCompleted = step1Completed;
        return (
          <div
            ref={(el) => {
              stepRefs.current[stepNum] = el;
            }}
            className={`rounded-lg border-2 shadow-sm transition-all duration-300 ease-in-out ${
              isExpanded ? "overflow-visible border-teal-600" : "overflow-hidden border-neutral-200"
            } bg-white`}
          >
            <button
              type="button"
              onClick={() => toggleStep(stepNum)}
              className={`flex w-full items-center justify-between px-5 py-3 transition-colors ${
                isExpanded ? "bg-teal-600 text-white" : "bg-neutral-100 text-neutral-900"
              }`}
            >
              <span className="flex items-center text-base font-semibold">
                1. Print or Embroidery
                {isCompleted && <span className="ml-2 text-xs">✓</span>}
              </span>
              <span className={`text-xs transition-transform duration-200 ${isExpanded ? "rotate-0" : ""}`}>
                {isExpanded ? "▼" : "▶"}
              </span>
            </button>
            {isExpanded && (
              <div className="border-t border-neutral-200 p-6 min-h-[320px] transition-all duration-300 ease-in-out">
                {(() => {
                  const maxPrintCm =
                    allowedPositions.length > 0
                      ? Math.max(
                          ...allowedPositions.map((p) => p.maxPrintWidthCm ?? 0)
                        ) || 30
                      : 30;
                  const maxEmbCm =
                    allowedPositions.length > 0
                      ? Math.max(
                          25,
                          ...allowedPositions.map(
                            (p) =>
                              p.maxEmbroideryWidthCm ?? p.maxPrintWidthCm ?? 0
                          )
                        )
                      : 25;
                  return (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => handleStep1Select("print")}
                        className={`flex flex-col items-center gap-4 rounded-xl border-2 p-6 transition-colors ${
                          buildState.step2 === "print"
                            ? "border-teal-600 bg-teal-50"
                            : "border-neutral-300 bg-white hover:border-neutral-400"
                        }`}
                      >
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-neutral-400 bg-neutral-50">
                          <img
                            src="/icons/print-drops.png"
                            alt=""
                            className="h-10 w-10 object-contain"
                          />
                        </div>
                        <span className="text-base font-medium text-neutral-900">
                          Print
                        </span>
                        <div className="flex items-center gap-1.5 text-sm text-neutral-600">
                          <span>Max Width: {maxPrintCm} cm</span>
                          <span
                            className="relative inline-flex"
                            onMouseEnter={() => setHoverInfo("print")}
                            onMouseLeave={() => setHoverInfo(null)}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <InformationCircleIcon
                              className="h-4 w-4 cursor-help text-neutral-400 hover:text-neutral-600"
                              aria-hidden
                            />
                            {hoverInfo === "print" && (
                              <div className="absolute left-1/2 top-full z-50 mt-1 w-72 -translate-x-1/2 rounded-lg border border-neutral-200 bg-white p-4 text-left shadow-lg">
                                <p className="text-sm text-neutral-700">
                                  Your design printed on the garment with ink or vinyl. Perfect for vibrant colours, intricate images or bold graphics.
                                </p>
                                <p className="mt-2 text-sm font-medium text-neutral-700">
                                  Max width {maxPrintCm}cm
                                </p>
                              </div>
                            )}
                          </span>
                        </div>
                        <span className="text-sm text-neutral-600">
                          One time setup charge: £5.99
                        </span>
                        <span
                          className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                            buildState.step2 === "print"
                              ? "bg-teal-600 text-white"
                              : "bg-teal-600 text-white hover:bg-teal-700"
                          }`}
                        >
                          SELECT
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep1Select("embroidery")}
                        className={`flex flex-col items-center gap-4 rounded-xl border-2 p-6 transition-colors ${
                          buildState.step2 === "embroidery"
                            ? "border-teal-600 bg-teal-50"
                            : "border-neutral-300 bg-white hover:border-neutral-400"
                        }`}
                      >
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-neutral-400 bg-neutral-50">
                          <img
                            src="/icons/embroidery-needle.png"
                            alt=""
                            className="h-10 w-10 object-contain"
                          />
                        </div>
                        <span className="text-base font-medium text-neutral-900">
                          Embroidery
                        </span>
                        <div className="flex items-center gap-1.5 text-sm text-neutral-600">
                          <span>Max Width: {maxEmbCm} cm</span>
                          <span
                            className="relative inline-flex"
                            onMouseEnter={() => setHoverInfo("embroidery")}
                            onMouseLeave={() => setHoverInfo(null)}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <InformationCircleIcon
                              className="h-4 w-4 cursor-help text-neutral-400 hover:text-neutral-600"
                              aria-hidden
                            />
                            {hoverInfo === "embroidery" && (
                              <div className="absolute left-1/2 top-full z-50 mt-1 w-72 -translate-x-1/2 rounded-lg border border-neutral-200 bg-white p-4 text-left shadow-lg">
                                <p className="text-sm text-neutral-700">
                                  Your design stitched to the garment using high quality Madeira™ threads. Ideal for workwear, uniforms or premium merchandise.
                                </p>
                                <p className="mt-2 text-sm text-neutral-700">
                                  A one time set up fee covers our expert team converting your design to stitches.
                                </p>
                                <p className="mt-2 text-sm font-medium text-neutral-700">
                                  Max width {maxEmbCm}cm
                                </p>
                              </div>
                            )}
                          </span>
                        </div>
                        <span className="text-sm text-neutral-600">
                          One time setup charge: £9.99
                        </span>
                        <span
                          className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                            buildState.step2 === "embroidery"
                              ? "bg-teal-600 text-white"
                              : "bg-teal-600 text-white hover:bg-teal-700"
                          }`}
                        >
                          SELECT
                        </span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        );
      })()}

      {/* Step 2: Position */}
      {(() => {
        const stepNum = 2;
        const isExpanded = expandedStep === stepNum;
        const isCompleted = step2Completed;
        return (
          <div
            ref={(el) => {
              stepRefs.current[stepNum] = el;
            }}
            className={`overflow-hidden rounded-lg border-2 shadow-sm transition-all duration-300 ease-in-out ${
              isExpanded ? "border-teal-600" : "border-neutral-200"
            } bg-white`}
          >
            <button
              type="button"
              onClick={() => toggleStep(stepNum)}
              className={`flex w-full items-center justify-between px-4 py-2.5 transition-colors ${
                isExpanded ? "bg-teal-600 text-white" : "bg-neutral-100 text-neutral-900"
              }`}
            >
              <span className="flex items-center text-sm font-semibold">
                2. Position
                {isCompleted && <span className="ml-2 text-xs">✓</span>}
              </span>
              <span className={`text-xs transition-transform duration-200 ${isExpanded ? "rotate-0" : ""}`}>
                {isExpanded ? "▼" : "▶"}
              </span>
            </button>
            {isExpanded && (
              <div className="border-t border-neutral-200 p-4 min-h-[120px] transition-all duration-300 ease-in-out">
                {allowedPositions.length === 0 ? (
                  <div className="space-y-1 text-sm text-neutral-500">
                    <p>No positions available for this product.</p>
                    <p className="text-xs">
                      {!product
                        ? "Product not found in C2O feed. Check C2O_STOCK_FEED_* env vars."
                        : !product.allowedPositions?.trim()
                          ? "Product has no allowed positions in C2O feed."
                          : "No matching positions. Check C2O positions feed and product allowed positions."}
                    </p>
                  </div>
                ) : (
                  (() => {
                    const groupedPositions = POSITION_GROUP_ORDER.map((group) => ({
                      group,
                      items: allowedPositions.filter((pos) => getPositionGroup(pos.name) === group),
                    })).filter((g) => g.items.length > 0);

                    return (
                      <>
                        {groupedPositions.map(({ group, items }) => (
                          <div key={group} className="mb-4 last:mb-0">
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                              {group}
                            </h4>
                            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-5">
                              {items.map((pos) => (
                                <PositionCard
                                  key={pos.code}
                                  code={pos.code}
                                  name={pos.name}
                                  isSelected={buildState.step3 === pos.code}
                                  onSelect={() => handleStep2Select(pos.code)}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </>
                    );
                  })()
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* Step 3: Upload / Design */}
      {(() => {
        const stepNum = 3;
        const isExpanded = expandedStep === stepNum;
        const canShow = step2Completed;
        return (
          <div
            ref={(el) => {
              stepRefs.current[stepNum] = el;
            }}
            className={`overflow-hidden rounded-lg border-2 shadow-sm transition-all duration-300 ease-in-out ${
              isExpanded ? "border-teal-600" : "border-neutral-200"
            } bg-white`}
          >
            <button
              type="button"
              onClick={() => toggleStep(stepNum)}
              className={`flex w-full items-center justify-between px-4 py-2.5 transition-colors ${
                isExpanded ? "bg-teal-600 text-white" : "bg-neutral-100 text-neutral-900"
              }`}
            >
              <span className="text-sm font-semibold">3. Upload / Design</span>
              <span className={`text-xs transition-transform duration-200 ${isExpanded ? "rotate-0" : ""}`}>
                {isExpanded ? "▼" : "▶"}
              </span>
            </button>
            {isExpanded && canShow && (
              <div className="border-t border-neutral-200 p-4 transition-all duration-300 ease-in-out">
                <div className="flex flex-col gap-4">
                    <input
                      ref={fileInputRef}
                      id="editor-build-file-input"
                      type="file"
                      accept={ACCEPT_ATTR}
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileSelect(file);
                        e.target.value = "";
                      }}
                    />
                    {!buildState.step4?.originalDataUrl &&
                    !buildState.step4?.previewPng &&
                    !buildState.step4?.previewPngUrl ? (
                      <>
                        {/* Upload zone */}
                        {isProcessingFile ? (
                          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 p-8">
                            <p className="text-sm text-neutral-600">
                              Processing PDF…
                            </p>
                          </div>
                        ) : (
                        <label
                          htmlFor="editor-build-file-input"
                          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 p-8 transition-colors hover:border-teal-400"
                          onDragOver={handleDragOver}
                          onDrop={handleDrop}
                        >
                          <CloudArrowUpIcon className="h-12 w-12 text-neutral-400" />
                          <p className="text-sm font-medium text-neutral-700">
                            Drag and drop or Browse
                          </p>
                          <p className="text-xs text-neutral-500">
                            File Types We Accept: {FILE_TYPES}
                          </p>
                          <p className="text-xs text-neutral-500">
                            Max file size: 200 MB
                          </p>
                        </label>
                        )}
                        {uploadError && (
                          <p className="text-sm text-red-600">{uploadError}</p>
                        )}

                        {/* Expert Tip */}
                        <div className="rounded-lg border border-teal-200 bg-teal-50/50">
                          <button
                            type="button"
                            onClick={() =>
                              setExpertTipExpanded((x) => !x)
                            }
                            className="flex w-full items-center gap-2 px-4 py-3 text-left"
                          >
                            <InformationCircleIcon className="h-5 w-5 shrink-0 text-teal-600" />
                            <span className="text-sm font-medium text-neutral-800">
                              Expert Tip – Upload the best quality file you have
                              available
                            </span>
                            <span
                              className={`ml-auto text-xs transition-transform ${
                                expertTipExpanded ? "rotate-180" : ""
                              }`}
                            >
                              ▼
                            </span>
                          </button>
                          {expertTipExpanded && (
                            <div className="border-t border-teal-200/50 px-4 pb-3 pt-2">
                              <p className="text-xs text-neutral-600">
                                Higher resolution and vector formats (e.g. .ai, .eps,
                                .pdf) produce the best results. Avoid low-resolution
                                images or heavily compressed JPEGs when possible.
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Info cards */}
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="flex gap-3 rounded-lg border border-neutral-200 p-3">
                            <DocumentTextIcon className="h-6 w-6 shrink-0 text-teal-600" />
                            <div>
                              <p className="text-xs font-semibold text-neutral-800">
                                Recommended file types
                              </p>
                              <p className="text-[11px] text-neutral-600">
                                We accept most files, but the best quality artwork
                                is usually .ai, .eps, .pdf or .psd.
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-3 rounded-lg border border-neutral-200 p-3">
                            <PhotoIcon className="h-6 w-6 shrink-0 text-teal-600" />
                            <div>
                              <p className="text-xs font-semibold text-neutral-800">
                                Image resolution
                              </p>
                              <p className="text-[11px] text-neutral-600">
                                300 dpi images produce the best results when saved
                                at the size you require.
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : !displayDataUrl ? (
                      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-sm text-neutral-500">
                        Loading image…
                      </div>
                    ) : (
                      /* Upload/Design UI */
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {/* Left: small preview */}
                        <div className="relative min-h-[200px] max-h-[280px] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
                          <img
                            src={
                              buildState.step4?.previewPng ??
                              buildState.step4?.previewPngUrl ??
                              displayDataUrl
                            }
                            alt="Preview"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        {/* Right: controls */}
                        <div className="flex flex-col gap-4">
                          <div>
                            <h3 className="mb-3 text-sm font-bold text-neutral-900">
                              Crop image
                            </h3>
                            <button
                              type="button"
                              onClick={() => setCropPopupOpen(true)}
                              className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                            >
                              Crop image
                            </button>
                            {buildState.step2 !== "embroidery" &&
                              imageNaturalSize && (() => {
                                const selectedPosition = buildState.step3
                                  ? allowedPositions.find(
                                      (p) => p.code === buildState.step3
                                    )
                                  : null;
                                const maxWidthCm =
                                  (selectedPosition?.maxPrintWidthCm ?? 30);
                                const recommendedWidthCm = buildState.step3
                                  ? Math.max(
                                        1,
                                        Math.round(maxWidthCm * (25 / 30))
                                      )
                                  : 10;
                                let cropW: number;
                                let cropH: number;
                                if (!crop) {
                                  cropW = imageNaturalSize.width;
                                  cropH = imageNaturalSize.height;
                                } else if (crop.unit === "px") {
                                  cropW = crop.width;
                                  cropH = crop.height;
                                } else {
                                  cropW =
                                    (crop.width / 100) * imageNaturalSize.width;
                                  cropH =
                                    (crop.height / 100) * imageNaturalSize.height;
                                }
                                const qualityAtWidth = getImageQualityAtWidth(
                                  Math.round(cropW),
                                  Math.round(cropH),
                                  recommendedWidthCm
                                );
                                const qualityColorMap = {
                                  Good: "font-medium text-green-600",
                                  Medium: "font-medium text-amber-600",
                                  Low: "font-medium text-red-600",
                                } as const;
                                return (
                                  <p className="mt-2 text-xs text-neutral-600">
                                    Image Quality:{" "}
                                    <span
                                      className={
                                        qualityColorMap[qualityAtWidth.label]
                                      }
                                    >
                                      {qualityAtWidth.label}
                                    </span>{" "}
                                    / {qualityAtWidth.dpi} DPI
                                  </p>
                                );
                              })()}
                            <div className="mt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={handleRotateLeft}
                                className="inline-flex items-center gap-1.5 rounded border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                              >
                                <ChevronLeftIcon className="h-4 w-4" />
                                Rotate Left
                              </button>
                              <button
                                type="button"
                                onClick={handleRotateRight}
                                className="inline-flex items-center gap-1.5 rounded border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                              >
                                Rotate Right
                                <ChevronRightIcon className="h-4 w-4" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={handleResetCrop}
                              className="text-xs text-teal-600 underline hover:text-teal-700"
                            >
                              Reset crop
                            </button>
                          </div>
                          <div>
                            <h3 className="mb-2 text-sm font-bold text-neutral-900">
                              Change image
                            </h3>
                            <button
                              type="button"
                              onClick={handleChangeImage}
                              className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                            >
                              <CloudArrowUpIcon className="h-4 w-4" />
                              Upload Image
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Step 4: Customisation Details */}
      {(() => {
        const stepNum = 4;
        const isExpanded = expandedStep === stepNum;
        const step4Completed =
          !!buildState.step4?.previewPng || !!buildState.step4?.previewPngUrl;
        const canShow = step2Completed && step4Completed;
        const selectedPosition = buildState.step3
          ? allowedPositions.find((p) => p.code === buildState.step3)
          : null;
        const maxWidthCm =
          buildState.step2 === "embroidery"
            ? 25
            : (selectedPosition?.maxPrintWidthCm ?? 30);
        const recommendedWidth =
          buildState.step2 === "embroidery"
            ? 18
            : Math.max(1, Math.round(maxWidthCm * (25 / 30)));
        const widthCm = buildState.step5?.widthCm ?? recommendedWidth;
        const pw = buildState.step4?.previewPngWidth ?? 0;
        const ph = buildState.step4?.previewPngHeight ?? 0;
        const qualityAtWidth =
          pw > 0 && ph > 0
            ? getImageQualityAtWidth(pw, ph, widthCm)
            : { label: "Good" as const, isGood: true, dpi: 0 };
        const showBlurry =
          pw > 0 &&
          ph > 0 &&
          (qualityAtWidth.label === "Low" ||
            qualityAtWidth.label === "Medium");
        const optimalWidthCm =
          pw > 0 && ph > 0
            ? getOptimalWidthForDpi(pw, ph, 200)
            : 0;
        const showOptimalWidthSuggestion =
          showBlurry &&
          optimalWidthCm >= 1 &&
          optimalWidthCm <= maxWidthCm &&
          optimalWidthCm < widthCm;
        const qualityColorMap = {
          Good: "font-medium text-green-600",
          Medium: "font-medium text-amber-600",
          Low: "font-medium text-red-600",
        } as const;
        const qualityColorClass =
          qualityColorMap[qualityAtWidth.label];

        return (
          <div
            ref={(el) => {
              stepRefs.current[stepNum] = el;
            }}
            className={`overflow-hidden rounded-lg border-2 shadow-sm transition-all duration-300 ease-in-out ${
              isExpanded ? "border-teal-600" : "border-neutral-200"
            } bg-white`}
          >
            <button
              type="button"
              onClick={() => toggleStep(stepNum)}
              className={`flex w-full items-center justify-between px-4 py-2.5 transition-colors ${
                isExpanded ? "bg-teal-600 text-white" : "bg-neutral-100 text-neutral-900"
              }`}
            >
              <span className="text-sm font-semibold">4. Customisation Details</span>
              <span className={`text-xs transition-transform duration-200 ${isExpanded ? "rotate-0" : ""}`}>
                {isExpanded ? "▼" : "▶"}
              </span>
            </button>
            {isExpanded && canShow && (
              <div className="border-t border-neutral-200 p-4 transition-all duration-300 ease-in-out">
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="w-12 shrink-0 text-xs font-medium text-neutral-700">
                        Width
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={maxWidthCm}
                        step={1}
                        value={widthCm}
                        onChange={(e) =>
                          setBuildState((prev) => ({
                            ...prev,
                            step5: {
                              ...prev.step5,
                              widthCm: Math.round(Number.parseFloat(e.target.value)) || 1,
                            },
                          }))
                        }
                        className="h-2 flex-1 accent-teal-600"
                      />
                      <span className="w-12 shrink-0 text-right text-xs font-medium text-neutral-700">
                        {widthCm} cm
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBuildState((prev) => ({
                          ...prev,
                          step5: {
                            ...prev.step5,
                            widthCm: recommendedWidth,
                          },
                        }))
                      }
                      className="text-xs text-teal-600 underline hover:text-teal-700"
                    >
                      Recommended: {recommendedWidth} cm
                    </button>
                  </div>

                  {buildState.step2 !== "embroidery" &&
                    pw > 0 &&
                    ph > 0 && (
                      <p className="text-xs text-neutral-600">
                        Image Quality:{" "}
                        <span className={qualityColorClass}>
                          {qualityAtWidth.label}
                        </span>{" "}
                        / {qualityAtWidth.dpi} DPI
                      </p>
                    )}

                  {buildState.step2 !== "embroidery" && showBlurry && (
                    <p className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                      Your image may appear blurry when printed at this width.{" "}
                      {showOptimalWidthSuggestion ? (
                        <>
                          Try reducing the size to {Math.round(optimalWidthCm)} cm. Or use our
                          Image Redraw Service to improve the quality of your
                          print.
                        </>
                      ) : (
                        <>
                          Try uploading a higher resolution image. Or use our
                          Image Redraw Service to improve the quality of your
                          print.
                        </>
                      )}
                    </p>
                  )}

                  <p className="text-xs text-neutral-600">
                    Application Type:{" "}
                    {buildState.step2 === "embroidery" ? "Embroidery" : "Print"}
                  </p>

                  {selectedPosition && (
                    <p className="text-xs text-neutral-600">
                      Position: {selectedPosition.name}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="editor-customisation-name"
                      className="mb-1 block text-xs font-medium text-neutral-700"
                    >
                      Customisation Name
                    </label>
                    <input
                      id="editor-customisation-name"
                      type="text"
                      value={buildState.step5?.customisationName ?? ""}
                      onChange={(e) =>
                        setBuildState((prev) => ({
                          ...prev,
                          step5: prev.step5
                            ? {
                                widthCm: prev.step5.widthCm ?? widthCm,
                                customisationName: e.target.value,
                              }
                            : {
                                widthCm,
                                customisationName: e.target.value,
                              },
                        }))
                      }
                      placeholder="design"
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>

                  {saveError && (
                    <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {saveError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (qualityAtWidth.label === "Good") {
                        void performSave();
                      } else {
                        setQualityModalConfirmed(false);
                        setShowQualityModal(true);
                      }
                    }}
                    disabled={saveLoading}
                    className="w-full rounded-lg bg-teal-600 px-4 py-3 font-semibold text-white hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saveLoading ? "Saving…" : "SAVE & PREVIEW"}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })()}
        </div>
      </div>

      {/* Right panel: mockup preview */}
      <div className="w-full lg:w-80 lg:shrink-0">
        <div className="sticky top-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <div className="flex justify-center gap-1">
              {MOCKUP_VIEWS.map(({ label, value }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setMockupView(value);
                    setMockupImgError(false);
                  }}
                  className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                    mockupView === value
                      ? "bg-teal-600 text-white"
                      : "border border-neutral-300 text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="relative aspect-square w-full overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
            {!mockupImgError ? (
              <img
                src={mockupSrc}
                alt=""
                className="h-full w-full object-contain"
                onError={() => {
                  if (colorSlug !== "white" && !mockupFallbackAttempted) {
                    setMockupFallbackAttempted(true);
                    setMockupImgError(false);
                  } else {
                    setMockupImgError(true);
                  }
                }}
              />
            ) : product?.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.productName}
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-neutral-500">
                Product image
              </div>
            )}
            {buildState.step3 && placement && (
              <div
                className="absolute flex items-center justify-center overflow-visible"
                style={{
                  left: `${placement.xPercent * 100}%`,
                  top: `${placement.yPercent * 100}%`,
                  width: `${placement.widthPercent * 100}%`,
                  height: `${placement.heightPercent * 100}%`,
                }}
              >
                {designImageUrl ? (
                  <div
                    className="flex shrink-0 items-center justify-center"
                    style={{ width: `${designScale * 100}%` }}
                  >
                    <img
                      src={designImageUrl}
                      alt=""
                      className="h-auto w-full"
                    />
                  </div>
                ) : (
                  <div className="h-full w-full bg-teal-500/80" />
                )}
              </div>
            )}
          </div>
          {((expandedStep === 2 && step2Completed) || (expandedStep === 3 && (step3Completed || !!displayDataUrl))) && (
            <button
              type="button"
              disabled={expandedStep === 3 && !displayDataUrl}
              onClick={async () => {
                if (expandedStep === 2) {
                  setExpandedStep(3);
                  return;
                }
                const step4Completed =
                  !!buildState.step4?.previewPng ||
                  !!buildState.step4?.previewPngUrl;
                if (expandedStep === 3 && !step4Completed) {
                  await handleSaveImage();
                }
                const pos = allowedPositions.find(
                  (p) => p.code === buildState.step3
                );
                const maxCm =
                  buildState.step2 === "embroidery"
                    ? 25
                    : (pos?.maxPrintWidthCm ?? 30);
                const recommended =
                  buildState.step2 === "embroidery"
                    ? 18
                    : Math.max(1, Math.round(maxCm * (25 / 30)));
                setBuildState((prev) => ({
                  ...prev,
                  step5:
                    prev.step5 ?? {
                      widthCm: recommended,
                      customisationName:
                        prev.step4?.originalFileName ?? "design",
                    },
                }));
                setExpandedStep(4);
              }}
              className="mt-4 w-full rounded-lg bg-teal-600 px-4 py-3 font-medium text-white hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-teal-600"
            >
              Next Stage
            </button>
          )}
          <div className="mt-6 border-t border-neutral-200 pt-6">
            <h3 className="mb-2 text-sm font-semibold text-neutral-900">
              Got any questions?
            </h3>
            <p className="mb-4 text-xs text-neutral-600">
              See our FAQ or call us on{" "}
              <a
                href="tel:+441234567890"
                className="font-medium text-teal-600 hover:text-teal-700"
              >
                01234 567890
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>

    {cropPopupOpen &&
      (displayDataUrl ||
        buildState.step4?.previewPng ||
        buildState.step4?.previewPngUrl) && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-lg border border-neutral-200 bg-white p-4 shadow-xl">
          <div className="flex max-h-[70vh] min-h-[300px] items-center justify-center overflow-hidden">
            {paddedCropImage ? (
              <ReactCrop
                crop={crop}
                onChange={(_, c) => {
                  const { size, contentX, contentY, contentWidth, contentHeight } =
                    paddedCropImage;
                  const cx = (contentX / size) * 100;
                  const cy = (contentY / size) * 100;
                  const cw = (contentWidth / size) * 100;
                  const ch = (contentHeight / size) * 100;
                  const prev = lastCropRef.current;
                  const isMove =
                    prev &&
                    Math.abs((c.width ?? 0) - (prev.width ?? 0)) < 0.01 &&
                    Math.abs((c.height ?? 0) - (prev.height ?? 0)) < 0.01;
                  let newX: number;
                  let newY: number;
                  let newW: number;
                  let newH: number;
                  if (isMove && prev) {
                    newW = c.width ?? prev.width ?? cw;
                    newH = c.height ?? prev.height ?? ch;
                    newX = Math.max(cx, Math.min(c.x, cx + cw - newW));
                    newY = Math.max(cy, Math.min(c.y, cy + ch - newH));
                  } else {
                    newX = Math.max(cx, Math.min(c.x, cx + cw - 1));
                    newY = Math.max(cy, Math.min(c.y, cy + ch - 1));
                    newW = Math.max(1, Math.min(c.width ?? cw, cx + cw - newX));
                    newH = Math.max(1, Math.min(c.height ?? ch, cy + ch - newY));
                  }
                  const next = {
                    ...c,
                    unit: "%" as const,
                    x: newX,
                    y: newY,
                    width: newW,
                    height: newH,
                  };
                  lastCropRef.current = next;
                  setCrop(next);
                }}
                aspect={undefined}
                className="max-h-[65vh]"
              >
                <img
                  ref={cropImgRef}
                  src={paddedCropImage.dataUrl}
                  alt="Crop"
                  className="max-h-[65vh] max-w-full object-contain"
                  onLoad={() => {
                    const { size, contentX, contentY, contentWidth, contentHeight } =
                      paddedCropImage;
                    const cx = (contentX / size) * 100;
                    const cy = (contentY / size) * 100;
                    const cw = (contentWidth / size) * 100;
                    const ch = (contentHeight / size) * 100;
                    const initial = {
                      unit: "%" as const,
                      x: cx,
                      y: cy,
                      width: cw,
                      height: ch,
                    };
                    lastCropRef.current = initial;
                    setCrop(initial);
                  }}
                />
              </ReactCrop>
            ) : (
              <div className="flex h-64 items-center justify-center text-sm text-neutral-500">
                Loading…
              </div>
            )}
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setCropPopupOpen(false);
                setPaddedCropImage(null);
                setCrop({ unit: "%", x: 0, y: 0, width: 100, height: 100 });
              }}
              className="rounded border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={async () => {
                await handleSaveImage();
                setCropPopupOpen(false);
                setPaddedCropImage(null);
              }}
              className="rounded bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    )}

    {showQualityModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="mx-4 max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-xl">
          <h3 className="mb-3 text-lg font-semibold text-neutral-900">
            Low Quality Image
          </h3>
          <p className="mb-4 text-sm text-neutral-600">
            The quality of your image is much lower than recommended. We
            strongly suggest uploading a higher resolution image.
          </p>
          <label className="mb-4 flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={qualityModalConfirmed}
              onChange={(e) => setQualityModalConfirmed(e.target.checked)}
              className="h-4 w-4 rounded border-neutral-300"
            />
            <span className="text-sm text-neutral-700">
              I am happy with the quality of my image
            </span>
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setShowQualityModal(false);
                setExpandedStep(4);
              }}
              className="flex-1 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              UPLOAD NEW
            </button>
            <button
              type="button"
              onClick={() => {
                void performSave().then(() => setShowQualityModal(false));
              }}
              disabled={!qualityModalConfirmed || saveLoading}
              className="flex-1 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              PROCEED ANYWAY
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
