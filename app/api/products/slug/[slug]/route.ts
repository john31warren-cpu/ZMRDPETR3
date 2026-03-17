import { getProductBySlug } from "content/products/get-product-by-slug";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  const { slug } = await params;
  if (!slug?.trim()) {
    return NextResponse.json(
      { error: "Slug is required" },
      { status: 400 }
    );
  }
  const product = getProductBySlug(slug.trim());
  if (!product) {
    return NextResponse.json(
      { error: "Product not found" },
      { status: 404 }
    );
  }
  return NextResponse.json(product);
}
