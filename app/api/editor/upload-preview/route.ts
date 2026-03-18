import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

const BUCKET = "design-previews";

/** Max file size – matches UI "Max file size: 200 MB". Configure Supabase Storage limit in Dashboard if needed. */
const MAX_FILE_BYTES = 200 * 1024 * 1024;

type MetadataPayload = {
  lineId?: string;
  sku?: string;
  slot: string;
  buildState: object;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

/** Sanitize storage path segment – only allow alphanumeric, hyphen, underscore. */
function sanitizeStorageId(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_") || "design";
}

function toUserFriendlyError(
  uploadError: { message?: string; error?: string; statusCode?: number }
): string {
  const msg = (uploadError.message ?? uploadError.error ?? "").toLowerCase();
  if (
    msg.includes("entity too large") ||
    msg.includes("413") ||
    msg.includes("exceeded the maximum allowed size") ||
    uploadError.statusCode === 413
  ) {
    return "Image is too large. Reduce dimensions or quality (e.g. 300 DPI) and try again.";
  }
  if (msg.includes("invalid key") || msg.includes("invalidkey")) {
    return "Invalid file path. Please try again.";
  }
  if (msg.includes("access denied") || msg.includes("403")) {
    return "Access denied. Check storage settings in Supabase.";
  }
  if (msg.includes("bucket not found") || msg.includes("nosuchbucket") || msg.includes("not found")) {
    return "Storage bucket 'design-previews' does not exist. Create it in Supabase Dashboard.";
  }
  return `Failed to upload preview: ${uploadError.message ?? uploadError.error ?? "unknown error"}`;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let file: File;
  let metadata: MetadataPayload;

  try {
    const formData = await req.formData();
    const fileField = formData.get("file");
    const metadataField = formData.get("metadata");

    if (!(fileField instanceof File) || fileField.size === 0) {
      return NextResponse.json(
        { error: "File is required" },
        { status: 400 }
      );
    }
    file = fileField;

    if (typeof metadataField !== "string") {
      return NextResponse.json(
        { error: "metadata is required" },
        { status: 400 }
      );
    }
    metadata = JSON.parse(metadataField) as MetadataPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid form data" },
      { status: 400 }
    );
  }

  const { lineId, sku, slot, buildState } = metadata ?? {};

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

  const buffer = Buffer.from(await file.arrayBuffer());

  if (buffer.length > MAX_FILE_BYTES) {
    return NextResponse.json(
      {
        error:
          "Image is too large. Reduce dimensions or quality (e.g. 300 DPI) and try again.",
      },
      { status: 413 }
    );
  }

  const supabase = getServerSupabase();

  const fileId = crypto.randomUUID();
  const rawStorageId = (lineId ?? sku ?? "").trim();
  const storageId = sanitizeStorageId(rawStorageId || "design");
  const storagePath = `${storageId}/${fileId}.png`;

  const isBucketNotFound = (err: { message?: string }) => {
    const m = (err.message ?? "").toLowerCase();
    return (
      m.includes("bucket not found") ||
      m.includes("nosuchbucket") ||
      m.includes("not found")
    );
  };

  try {
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, buffer, {
        contentType: "image/png",
        upsert: false,
      });

    if (uploadError) {
      if (isBucketNotFound(uploadError)) {
        const { error: createError } = await supabase.storage.createBucket(
          BUCKET,
          { public: true }
        );
        if (createError) {
          console.error("[upload-preview] create bucket error:", createError);
          return NextResponse.json(
            {
              error: toUserFriendlyError(createError as { message?: string }),
            },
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
            {
              error: toUserFriendlyError(
                retryError as { message?: string; error?: string; statusCode?: number }
              ),
            },
            { status: 500 }
          );
        }
      } else {
        console.error("[upload-preview] upload error:", uploadError);
        return NextResponse.json(
          {
            error: toUserFriendlyError(
              uploadError as { message?: string; error?: string; statusCode?: number }
            ),
          },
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
