import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

const BUCKET = "design-previews";

type UploadPayload = {
  previewPng: string;
  lineId?: string;
  sku?: string;
  slot: string;
  buildState: object;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function decodeBase64ToBuffer(dataUrl: string): Buffer {
  const base64 = dataUrl.includes(",")
    ? dataUrl.split(",")[1]
    : dataUrl;
  if (!base64) {
    throw new Error("Invalid base64 data");
  }
  return Buffer.from(base64, "base64");
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: UploadPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { previewPng, lineId, sku, slot, buildState } = body ?? {};

  if (!isNonEmptyString(previewPng)) {
    return NextResponse.json(
      { error: "previewPng is required" },
      { status: 400 }
    );
  }

  if (!isNonEmptyString(lineId) && !isNonEmptyString(sku)) {
    return NextResponse.json(
      { error: "lineId or sku is required" },
      { status: 400 }
    );
  }

  const validSlots = ["1", "2", "3", "4", "5", "6"];
  if (!validSlots.includes(slot)) {
    return NextResponse.json(
      { error: "slot must be 1, 2, 3, 4, 5, or 6" },
      { status: 400 }
    );
  }

  const slotNum = Number.parseInt(slot, 10);

  let buffer: Buffer;
  try {
    buffer = decodeBase64ToBuffer(previewPng);
  } catch {
    return NextResponse.json(
      { error: "Invalid base64 previewPng" },
      { status: 400 }
    );
  }

  const supabase = getServerSupabase();

  const fileId = crypto.randomUUID();
  const storageId = (lineId ?? sku ?? "").trim();
  const storagePath = `${storageId}/${fileId}.png`;

  try {
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, buffer, {
        contentType: "image/png",
        upsert: false,
      });

    if (uploadError) {
      if (uploadError.message?.includes("Bucket not found")) {
        const { error: createError } = await supabase.storage.createBucket(
          BUCKET,
          { public: true }
        );
        if (createError) {
          console.error("[upload-preview] create bucket error:", createError);
          return NextResponse.json(
            { error: "Storage bucket not available. Create 'design-previews' in Supabase Dashboard." },
            { status: 500 }
          );
        }
        const { error: retryError } = await supabase.storage
          .from(BUCKET)
          .upload(storagePath, buffer, {
            contentType: "image/png",
            upsert: false,
          });
        if (retryError) {
          console.error("[upload-preview] upload retry error:", retryError);
          return NextResponse.json(
            { error: "Failed to upload preview" },
            { status: 500 }
          );
        }
      } else {
        console.error("[upload-preview] upload error:", uploadError);
        return NextResponse.json(
          { error: "Failed to upload preview" },
          { status: 500 }
        );
      }
    }

    const buildStateJson = buildState && typeof buildState === "object"
      ? buildState
      : {};

    const { data: row, error: insertError } = await supabase
      .from("editor_slot_designs")
      .insert({
        sku: isNonEmptyString(sku) ? sku.trim() : null,
        line_id: isNonEmptyString(lineId) ? lineId.trim() : null,
        slot: slotNum,
        png_storage_path: storagePath,
        build_state_json: buildStateJson,
        session_id: null,
      })
      .select("id")
      .single();

    if (insertError) {
      console.error("[upload-preview] insert error:", insertError);
      await supabase.storage.from(BUCKET).remove([storagePath]);
      return NextResponse.json(
        { error: "Failed to save design record" },
        { status: 500 }
      );
    }

    const url = `${process.env.SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${storagePath}`;

    return NextResponse.json(
      { url, id: row.id },
      { status: 201 }
    );
  } catch (e) {
    console.error("[upload-preview] unexpected error:", e);
    return NextResponse.json(
      { error: "Failed to save" },
      { status: 500 }
    );
  }
}
