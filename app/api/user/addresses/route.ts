import { NextRequest, NextResponse } from "next/server";
import { createAuthClient } from "lib/supabase/auth-client";

type AddressPayload = {
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country?: string;
  company_name?: string;
  is_default?: boolean;
};

export async function GET(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const authSupabase = createAuthClient(token);
  const { data: { user }, error: authError } = await authSupabase.auth.getUser(token);

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await authSupabase
    .from("user_addresses")
    .select("id, label, line1, line2, city, postcode, country, company_name, is_default, created_at")
    .eq("user_id", user.id)
    .order("is_default", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[addresses] list failed:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ addresses: data ?? [] });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const authSupabase = createAuthClient(token);
  const { data: { user }, error: authError } = await authSupabase.auth.getUser(token);

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: AddressPayload;
  try {
    body = await req.json();
    if (!body?.line1?.trim() || !body?.city?.trim() || !body?.postcode?.trim()) {
      return NextResponse.json(
        { error: "line1, city, postcode are required" },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { count } = await authSupabase
    .from("user_addresses")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  if ((count ?? 0) >= 3) {
    return NextResponse.json(
      { error: "Maximum 3 addresses allowed" },
      { status: 400 }
    );
  }

  if (body.is_default) {
    await authSupabase
      .from("user_addresses")
      .update({ is_default: false })
      .eq("user_id", user.id);
  }

  const { data, error } = await authSupabase
    .from("user_addresses")
    .insert({
      user_id: user.id,
      label: body.label?.trim() || null,
      line1: body.line1.trim(),
      line2: body.line2?.trim() || null,
      city: body.city.trim(),
      postcode: body.postcode.trim(),
      country: (body.country?.trim() === "England" || body.country?.trim() === "United Kingdom" ? "GB" : body.country?.trim()) || "GB",
      company_name: body.company_name?.trim() || null,
      is_default: body.is_default ?? false,
    })
    .select("id, label, line1, line2, city, postcode, country, company_name, is_default")
    .single();

  if (error) {
    console.error("[addresses] insert failed:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ address: data });
}
