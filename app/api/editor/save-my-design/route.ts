import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

type SavePayload = {
  designId: string;
  productSlug: string;
  sku: string;
  colorName: string;
  colorIndex?: number;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: SavePayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { designId, productSlug, sku, colorName, colorIndex } = body ?? {};
  if (!isNonEmptyString(designId)) {
    return NextResponse.json(
      { error: "designId is required" },
      { status: 400 }
    );
  }
  if (!isNonEmptyString(productSlug)) {
    return NextResponse.json(
      { error: "productSlug is required" },
      { status: 400 }
    );
  }
  if (!isNonEmptyString(sku)) {
    return NextResponse.json(
      { error: "sku is required" },
      { status: 400 }
    );
  }
  if (!isNonEmptyString(colorName)) {
    return NextResponse.json(
      { error: "colorName is required" },
      { status: 400 }
    );
  }

  const supabaseAdmin = getServerSupabase();

  const { data: designRow, error: fetchError } = await supabaseAdmin
    .from("editor_slot_designs")
    .select("png_storage_path, build_state_json")
    .eq("id", designId)
    .single();

  if (fetchError || !designRow) {
    return NextResponse.json(
      { error: "Design not found" },
      { status: 404 }
    );
  }

  const buildState = designRow.build_state_json as Record<string, unknown> | null;
  const step2 = buildState?.step2 as string | undefined;
  const step3 = buildState?.step3 as string | undefined;
  const step5 = buildState?.step5 as { customisationName?: string } | undefined;
  const step4 = buildState?.step4 as { originalFileName?: string } | undefined;

  const name =
    step5?.customisationName ?? step4?.originalFileName ?? "design";

  if (!step2 || !step3) {
    return NextResponse.json(
      { error: "Invalid design state (missing step2 or step3)" },
      { status: 400 }
    );
  }

  const authSupabase = createAuthClient(token);
  const { data: { user }, error: userError } = await authSupabase.auth.getUser(
    token
  );

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { error: insertError } = await authSupabase
    .from("user_saved_designs")
    .insert({
      user_id: user.id,
      product_slug: productSlug.trim(),
      sku: sku.trim(),
      color_name: colorName.trim(),
      color_index: typeof colorIndex === "number" ? colorIndex : 0,
      customisation_type: step2,
      position_code: step3,
      design_step1: null,
      design_json: buildState ?? null,
      preview_storage_path: designRow.png_storage_path ?? null,
      name: name || "design",
    });

  if (insertError) {
    console.error("[save-my-design] insert error:", insertError);
    return NextResponse.json(
      { error: "Failed to save design" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
