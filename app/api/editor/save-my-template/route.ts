import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

type SlotDesign = {
  slot: number;
  designId: string;
};

type SaveTemplatePayload = {
  lineId?: string;
  templateId?: string;
  sku: string;
  productSlug: string;
  colorName: string;
  colorIndex?: number;
  slotDesigns: SlotDesign[];
  name?: string;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: SaveTemplatePayload;
  try {
    body = await req.json();
  } catch (e) {
    console.error("[save-my-template] JSON parse error:", e);
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { sku, productSlug, colorName, colorIndex, slotDesigns, name, templateId } =
    body ?? {};
  if (!isNonEmptyString(sku)) {
    return NextResponse.json({ error: "sku is required" }, { status: 400 });
  }
  if (!isNonEmptyString(productSlug)) {
    return NextResponse.json(
      { error: "productSlug is required" },
      { status: 400 }
    );
  }
  if (!isNonEmptyString(colorName)) {
    return NextResponse.json(
      { error: "colorName is required" },
      { status: 400 }
    );
  }
  if (!Array.isArray(slotDesigns) || slotDesigns.length === 0) {
    return NextResponse.json(
      { error: "slotDesigns must be a non-empty array" },
      { status: 400 }
    );
  }

  const authSupabase = createAuthClient(token);
  const { data: { user }, error: userError } = await authSupabase.auth.getUser(
    token
  );

  if (userError || !user) {
    console.error("[save-my-template] auth error:", userError?.message);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const supabaseAdmin = getServerSupabase();
  const designsJson: Array<{
    slot: number;
    position_code: string;
    customisation_type: string;
    preview_storage_path: string;
    design_step1: string | null;
    widthCm: number;
    build_state: Record<string, unknown> | null;
  }> = [];
  const notFoundIds: string[] = [];

  for (const { slot, designId } of slotDesigns) {
    if (typeof slot !== "number" || slot < 1 || slot > 6) continue;
    if (!isNonEmptyString(designId)) continue;
    if (!UUID_REGEX.test(designId)) {
      console.warn("[save-my-template] invalid designId format:", designId);
      continue;
    }

    const { data: row, error } = await supabaseAdmin
      .from("editor_slot_designs")
      .select("png_storage_path, build_state_json")
      .eq("id", designId)
      .single();

    if (error) {
      console.warn(
        "[save-my-template] design not found:",
        designId,
        error.message
      );
      notFoundIds.push(designId);
      continue;
    }
    if (!row?.png_storage_path) {
      notFoundIds.push(designId);
      continue;
    }

    const buildState = row.build_state_json as Record<string, unknown> | null;
    const step2 = buildState?.step2 as string | undefined;
    const step3 = buildState?.step3 as string | undefined;
    if (!step2 || !step3) {
      console.warn(
        "[save-my-template] design missing step2/step3:",
        designId
      );
      continue;
    }

    const step5 = buildState?.step5 as { widthCm?: number } | undefined;
    const widthCm =
      typeof step5?.widthCm === "number" && step5.widthCm > 0
        ? step5.widthCm
        : 10;

    designsJson.push({
      slot,
      position_code: step3,
      customisation_type: step2,
      preview_storage_path: row.png_storage_path,
      design_step1: null,
      widthCm,
      build_state: buildState,
    });
  }

  if (designsJson.length === 0) {
    const msg =
      notFoundIds.length > 0
        ? `Designs not found (may have expired). Please re-save from the editor.`
        : "No valid designs found. Ensure each slot has a saved design (SAVE & PREVIEW).";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const templateName =
    name?.trim() ||
    `${productSlug} ${colorName}`.trim() ||
    "My template";

  const payload: Record<string, unknown> = {
    product_slug: productSlug.trim(),
    sku: sku.trim(),
    color_name: colorName.trim(),
    color_index: typeof colorIndex === "number" ? colorIndex : 0,
    name: templateName,
    designs_json: designsJson,
  };

  if (
    isNonEmptyString(templateId) &&
    UUID_REGEX.test(templateId.trim())
  ) {
    const id = templateId.trim();
    const { data: existingRow, error: fetchError } = await authSupabase
      .from("user_saved_templates")
      .select("designs_json")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    if (fetchError || !existingRow) {
      console.error(
        "[save-my-template] fetch template error:",
        fetchError?.message
      );
      return NextResponse.json(
        { error: "Template not found" },
        { status: 404 }
      );
    }

    const existingDesigns = (existingRow.designs_json ?? []) as Array<{
      slot: number;
      position_code: string;
      customisation_type: string;
      preview_storage_path: string;
      design_step1: string | null;
      widthCm: number;
      build_state: Record<string, unknown> | null;
    }>;
    const newBySlot = new Map(designsJson.map((d) => [d.slot, d]));
    const mergedDesigns = [1, 2, 3]
      .map((slot) => newBySlot.get(slot) ?? existingDesigns.find((d) => d.slot === slot))
      .filter((d): d is NonNullable<typeof d> => d != null)
      .sort((a, b) => a.slot - b.slot);

    const updatePayload = {
      ...payload,
      designs_json: mergedDesigns,
    };

    const { error: updateError } = await authSupabase
      .from("user_saved_templates")
      .update(updatePayload)
      .eq("id", id)
      .eq("user_id", user.id);

    if (updateError) {
      console.error(
        "[save-my-template] update error:",
        updateError.code,
        updateError.message
      );
      return NextResponse.json(
        {
          error:
            updateError.message || "Failed to update template",
        },
        { status: 500 }
      );
    }
    return NextResponse.json({ success: true, templateId: id });
  }

  const insertPayload = { ...payload, user_id: user.id };
  const { data: inserted, error: insertError } = await authSupabase
    .from("user_saved_templates")
    .insert(insertPayload)
    .select("id")
    .single();

  if (insertError) {
    console.error(
      "[save-my-template] insert error:",
      insertError.code,
      insertError.message,
      insertError.details
    );
    const isTableMissing =
      insertError.message?.includes("does not exist") ||
      insertError.code === "42P01";
    return NextResponse.json(
      {
        error: isTableMissing
          ? "Database not ready. Run migrations: supabase db push"
          : insertError.message || "Failed to save template",
      },
      { status: 500 }
    );
  }

  const newId = inserted?.id ?? null;
  return NextResponse.json(
    { success: true, templateId: newId },
    { status: 201 }
  );
}
