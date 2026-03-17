import { createAuthClient } from "lib/supabase/auth-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const authSupabase = createAuthClient(token);
  const { data: { user }, error: userError } = await authSupabase.auth.getUser(
    token
  );

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: designs, error } = await authSupabase
    .from("user_saved_designs")
    .select("id, product_slug, sku, color_name, name, preview_storage_path, created_at, customisation_type, position_code")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[user/designs] fetch error:", error);
    return NextResponse.json(
      { error: "Failed to load designs" },
      { status: 500 }
    );
  }

  const baseUrl =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const bucket = "design-previews";

  const items = (designs ?? []).map((d) => ({
    id: d.id,
    productSlug: d.product_slug,
    sku: d.sku,
    colorName: d.color_name,
    name: d.name,
    previewUrl: d.preview_storage_path
      ? `${baseUrl}/storage/v1/object/public/${bucket}/${d.preview_storage_path}`
      : null,
    createdAt: d.created_at,
    customisationType: d.customisation_type,
    positionCode: d.position_code,
  }));

  return NextResponse.json({ designs: items });
}
