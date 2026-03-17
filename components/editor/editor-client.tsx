"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function EditorClient() {
  const [imageUrl, setImageUrl] = useState("");
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const canvasRef = useRef<{ toJSON: () => unknown; add: (obj: unknown) => void; requestRenderAll: () => void; dispose: () => void } | null>(null);
  const fabricRef = useRef<typeof import("fabric") | null>(null);

  // Init Fabric canvas (client-only)
  useEffect(() => {
    let disposed = false;
    async function init() {
      const fabric = await import("fabric");
      if (disposed) return;
      const el = document.getElementById("editor-canvas");
      if (!el) return;
      fabricRef.current = fabric;
      const canvas = new fabric.Canvas("editor-canvas", {
        width: 600,
        height: 400,
      });
      canvasRef.current = canvas as unknown as NonNullable<typeof canvasRef.current>;
      if (!disposed) setCanvasReady(true);
    }
    init();
    return () => {
      disposed = true;
      setCanvasReady(false);
      fabricRef.current = null;
      if (canvasRef.current) {
        canvasRef.current.dispose();
        canvasRef.current = null;
      }
    };
  }, []);

  const addText = useCallback(() => {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    if (!canvas || !fabric) return;
    const text = new fabric.Textbox("Text", {
      left: 50,
      top: 50,
      width: 200,
      fontSize: 24,
    });
    canvas.add(text);
    canvas.requestRenderAll();
  }, []);

  const addImageFromUrl = useCallback(() => {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    const url = imageUrl.trim();
    if (!canvas || !fabric || !url) return;
    fabric.FabricImage.fromURL(url)
      .then((img: { set: (opts: { left: number; top: number }) => void }) => {
        img.set({ left: 80, top: 80 });
        canvas.add(img);
        canvas.requestRenderAll();
        setImageUrl("");
      })
      .catch(() => {
        setSaveMessage({ type: "error", text: "Failed to load image from URL" });
      });
  }, [imageUrl]);

  const saveDesign = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSaveMessage(null);
    let designJson: unknown;
    try {
      designJson = canvas.toJSON();
    } catch {
      setSaveMessage({ type: "error", text: "Failed to save design" });
      return;
    }
    try {
      const res = await fetch("/api/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          design_json: designJson,
        }),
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
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-4 text-xl font-semibold text-black">
        Design Editor
      </h1>

      <div className="mb-4">
        <canvas id="editor-canvas" className="border border-neutral-300 bg-white" />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={addText}
          disabled={!canvasReady}
          className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white hover:bg-neutral-700 disabled:opacity-50"
        >
          Add text
        </button>
        <div className="flex items-center gap-2">
          <input
            type="url"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addImageFromUrl()}
            className="rounded border border-neutral-300 px-2 py-1.5 text-sm"
          />
          <button
            type="button"
            onClick={addImageFromUrl}
            disabled={!canvasReady}
            className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white hover:bg-neutral-700 disabled:opacity-50"
          >
            Add image
          </button>
        </div>
        <button
          type="button"
          onClick={saveDesign}
          disabled={!canvasReady}
          className="rounded bg-teal-600 px-3 py-1.5 text-sm text-white hover:bg-teal-500 disabled:opacity-50"
        >
          Save design
        </button>
      </div>

      {saveMessage && (
        <p
          className={
            saveMessage.type === "success"
              ? "text-green-600"
              : "text-red-600"
          }
        >
          {saveMessage.text}
        </p>
      )}
    </div>
  );
}
