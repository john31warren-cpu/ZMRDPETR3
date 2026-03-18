import type { Crop } from "react-image-crop";

/** Convert data URL to Blob (avoids JSON.stringify of huge base64). */
export function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(",");
  const mime = header?.match(/data:([^;]+)/)?.[1] ?? "image/png";
  const binary = atob(base64 ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

/** Fetch image URL and convert to data URL. */
export function urlToDataUrl(url: string): Promise<string> {
  return fetch(url)
    .then((r) => r.blob())
    .then(
      (blob) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = () => reject(new Error("Failed to read blob"));
          reader.readAsDataURL(blob);
        })
    );
}

/** Rotate image by degrees (90, 180, 270) and return as data URL. */
export function rotateImageDataUrl(dataUrl: string, degrees: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("No canvas context"));
        return;
      }
      const d =
        degrees === 90 || degrees === 270
          ? { w: img.height, h: img.width }
          : { w: img.width, h: img.height };
      canvas.width = d.w;
      canvas.height = d.h;
      ctx.translate(d.w / 2, d.h / 2);
      ctx.rotate((degrees * Math.PI) / 180);
      ctx.translate(-img.width / 2, -img.height / 2);
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

/** Get pixel crop from crop (handles both px and %). */
function getPixelCrop(
  crop: Crop,
  imgWidth: number,
  imgHeight: number
): { x: number; y: number; width: number; height: number } {
  const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);
  if (crop.unit === "px") {
    return {
      x: num(crop.x),
      y: num(crop.y),
      width: Math.max(1, num(crop.width)),
      height: Math.max(1, num(crop.height)),
    };
  }
  const x = (num(crop.x) / 100) * imgWidth;
  const y = (num(crop.y) / 100) * imgHeight;
  const width = Math.max(1, (num(crop.width) / 100) * imgWidth);
  const height = Math.max(1, (num(crop.height) / 100) * imgHeight);
  return { x, y, width, height };
}

/**
 * Resize a data URL to fit under maxBytes. Keeps payload small to avoid
 * JSON.stringify "Invalid string length" and Supabase Storage limits.
 */
export function resizeDataUrlToFitMaxBytes(
  dataUrl: string,
  maxBytes: number = 40 * 1024 * 1024
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      const minDim = 600;

      const tryExport = (width: number, height: number): string => {
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);
        const ctx = canvas.getContext("2d");
        if (!ctx) return "";
        ctx.drawImage(img, 0, 0, width, height);
        return canvas.toDataURL("image/png");
      };

      const getSize = (url: string): number => {
        const b64 = url.includes(",") ? url.split(",")[1] ?? "" : url;
        return (b64.length * 3) / 4;
      };

      let result = tryExport(w, h);
      let size = getSize(result);

      if (size <= maxBytes) {
        resolve(result);
        return;
      }

      // Scale down until it fits (PNG stays compatible with C2O)
      let scale = Math.sqrt(maxBytes / size) * 0.85;
      for (let i = 0; i < 10; i++) {
        w = Math.max(minDim, Math.round(w * scale));
        h = Math.max(minDim, Math.round(h * scale));
        result = tryExport(w, h);
        size = getSize(result);
        if (size <= maxBytes) break;
        scale *= 0.7;
      }

      resolve(result);
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

/** Crop image and return as data URL. Uses loaded image's natural dimensions. */
export function getCroppedCanvas(
  dataUrl: string,
  crop: Crop,
  imgWidth: number,
  imgHeight: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const px = getPixelCrop(crop, w, h);
      const canvas = document.createElement("canvas");
      canvas.width = px.width;
      canvas.height = px.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("No canvas context"));
        return;
      }
      ctx.drawImage(
        img,
        px.x,
        px.y,
        px.width,
        px.height,
        0,
        0,
        px.width,
        px.height
      );
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

/** Estimate DPI: max dimension / 3.5 (assumed print size in inches). */
export function estimateDpi(
  naturalWidth: number,
  naturalHeight: number
): number {
  const maxDim = Math.max(naturalWidth, naturalHeight);
  return Math.round(maxDim / 3.55);
}

/** Quality: Good if min dimension >= 800, else Low. */
export function getImageQuality(
  naturalWidth: number,
  naturalHeight: number
): { label: string; isGood: boolean } {
  const minDim = Math.min(naturalWidth, naturalHeight);
  const isGood = minDim >= 800;
  return {
    label: isGood ? "Good" : "Low",
    isGood,
  };
}

/**
 * Returns the width in cm at which the image would have DPI >= targetDpi.
 * E.g. a small image (800px) at 25cm has low DPI – this returns ~7cm,
 * at which DPI would be sufficient.
 */
export function getOptimalWidthForDpi(
  naturalWidth: number,
  naturalHeight: number,
  targetDpi: number = 150
): number {
  const maxDim = Math.max(naturalWidth, naturalHeight);
  // DPI = pixels / (widthCm / 2.54) => widthCm = pixels * 2.54 / DPI
  const cm = (maxDim * 2.54) / targetDpi;
  return Math.round(cm); // whole numbers only (10, 11, 12, …)
}

/** DPI at given print width (cm): maxDimension / (widthCm / 2.54). */
export function estimateDpiAtWidth(
  naturalWidth: number,
  naturalHeight: number,
  widthCm: number
): number {
  const maxDim = Math.max(naturalWidth, naturalHeight);
  const widthInches = widthCm / 2.54;
  return widthInches > 0 ? Math.round(maxDim / widthInches) : 0;
}

/**
 * Creates a square image with letterboxing (padding). Non-square images are
 * centered in a max(w,h) × max(w,h) canvas with white padding.
 * Returns the padded data URL and content bounds (original image area in the square).
 */
export function padImageToSquare(
  dataUrl: string
): Promise<{
  dataUrl: string;
  size: number;
  contentX: number;
  contentY: number;
  contentWidth: number;
  contentHeight: number;
}> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = img.width;
      const h = img.height;
      const size = Math.max(w, h);
      const padX = (size - w) / 2;
      const padY = (size - h) / 2;

      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("No canvas context"));
        return;
      }
      const stripeHeight = 12;
      for (let y = 0; y < size; y += stripeHeight) {
        ctx.fillStyle = (y / stripeHeight) % 2 === 0 ? "#f5f5f5" : "#e5e5e5";
        ctx.fillRect(0, y, size, Math.min(stripeHeight, size - y));
      }
      ctx.drawImage(img, padX, padY, w, h);

      resolve({
        dataUrl: canvas.toDataURL("image/png"),
        size,
        contentX: padX,
        contentY: padY,
        contentWidth: w,
        contentHeight: h,
      });
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

/** Quality at given width: Good (DPI ≥ 200), Medium (150–199), Low (< 150). */
export function getImageQualityAtWidth(
  naturalWidth: number,
  naturalHeight: number,
  widthCm: number
): { label: "Good" | "Medium" | "Low"; isGood: boolean; dpi: number } {
  const dpi = estimateDpiAtWidth(naturalWidth, naturalHeight, widthCm);
  let label: "Good" | "Medium" | "Low";
  if (dpi >= 200) label = "Good";
  else if (dpi >= 150) label = "Medium";
  else label = "Low";
  return { label, isGood: dpi >= 150, dpi };
}
