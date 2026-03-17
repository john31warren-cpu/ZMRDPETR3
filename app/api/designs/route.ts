import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

const VALID_CUSTOMISATION_TYPES = ["print", "embroidery"] as const;

type DesignPayload = {
  product_id?: string | null;
  position_code?: string | null;
  design_json?: unknown;
  png_storage_path?: string | null;
  customisation_type?: string | null;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: DesignPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const {
    product_id,
    position_code,
    design_json,
    png_storage_path,
    customisation_type: customisationTypeParam,
  } = body ?? {};

  const supabase = getServerSupabase();

  if (product_id != null && isNonEmptyString(product_id)) {
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id")
      .eq("id", product_id.trim())
      .maybeSingle();

    if (productError) {
      console.error("[POST /api/designs] products lookup error:", productError);
      return NextResponse.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }

    if (!product) {
      return NextResponse.json(
        { error: "Invalid or unknown product_id" },
        { status: 400 }
      );
    }
  }

  let ct = "";
  if (typeof customisationTypeParam === "string") {
    const raw = customisationTypeParam.trim().toLowerCase();
    if (raw === "embroidery") {
      ct = "embroidery";
    } else if (raw === "print" || raw === "print_1colour" || raw === "") {
      ct = "print";
    }
  }
  const customisation_type =
    ct && VALID_CUSTOMISATION_TYPES.includes(ct as (typeof VALID_CUSTOMISATION_TYPES)[number])
      ? ct
      : null;

  const row = {
    product_id: isNonEmptyString(product_id) ? product_id.trim() : null,
    position_code:
      position_code != null && typeof position_code === "string" && position_code.trim()
        ? position_code.trim()
        : null,
    design_json: design_json ?? null,
    png_storage_path:
      (typeof png_storage_path === "string" && png_storage_path) ?? null,
    customisation_type,
  };

  const { data: inserted, error: insertError } = await supabase
    .from("product_designs")
    .insert(row)
    .select("id, product_id, position_code, design_json, png_storage_path, customisation_type, created_at, updated_at")
    .single();

  if (insertError) {
    console.error("[POST /api/designs] insert error:", insertError);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }

  return NextResponse.json(inserted, { status: 201 });
}
