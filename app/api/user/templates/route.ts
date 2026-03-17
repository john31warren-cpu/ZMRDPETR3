import { createAuthClient } from "lib/supabase/auth-client";
import { NextRequest, NextResponse } from "next/server";

type DesignInJson = {
  slot: number;
  position_code: string;
  customisation_type: string;
  preview_storage_path?: string;
  widthCm?: number;
};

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

  const { data: templates, error } = await authSupabase
    .from("user_saved_templates")
    .select("id, product_slug, sku, color_name, name, designs_json, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[user/templates] fetch error:", error);
    return NextResponse.json(
      { error: "Failed to load templates" },
      { status: 500 }
    );
  }

  const baseUrl =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const bucket = "design-previews";

  const items = (templates ?? []).map((t) => {
    const designs = (t.designs_json ?? []) as DesignInJson[];
    const designsWithUrl = designs.map((d) => ({
      ...d,
      previewUrl: d.preview_storage_path
        ? `${baseUrl}/storage/v1/object/public/${bucket}/${d.preview_storage_path}`
        : null,
    }));
    const firstDesign = designsWithUrl[0];
    const previewUrl = firstDesign?.previewUrl ?? null;
    const slotCount = designsWithUrl.length;

    return {
      id: t.id,
      productSlug: t.product_slug,
      sku: t.sku,
      colorName: t.color_name,
      name: t.name,
      previewUrl,
      slotCount,
      designs: designsWithUrl,
      createdAt: t.created_at,
    };
  });

  return NextResponse.json({ templates: items });
}
