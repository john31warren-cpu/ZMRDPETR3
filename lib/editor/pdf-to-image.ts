/**
 * Converts the first page of a PDF file to a PNG data URL using PDF.js.
 * Used for preview in the editor when <img> cannot display data:application/pdf.
 */

let workerInitialized = false;

async function ensureWorker() {
  if (workerInitialized) return;
  const pdfjs = await import("pdfjs-dist");
  if (typeof globalThis.window !== "undefined") {
    pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  }
  workerInitialized = true;
}

export async function pdfFirstPageToDataUrl(file: File): Promise<string> {
  await ensureWorker();

  const arrayBuffer = await file.arrayBuffer();
  const pdfjs = await import("pdfjs-dist");
  const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2 });
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context not available");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const renderTask = page.render({
    canvasContext: ctx,
    viewport,
    canvas,
    background: "rgba(0,0,0,0)", // Preserve PDF transparency (no white background)
  });
  await renderTask.promise;
  return canvas.toDataURL("image/png");
}
