import { getPositions } from "lib/c2o/positions";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  try {
    const positions = await getPositions();
    return NextResponse.json(positions);
  } catch (e) {
    console.error("[GET /api/positions] error:", e);
    return NextResponse.json(
      { error: "Failed to load positions" },
      { status: 500 }
    );
  }
}
