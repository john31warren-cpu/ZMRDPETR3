import { NextResponse } from "next/server";

/**
 * Locations table removed – single domain, no location_id in DB.
 * Returns empty array for backward compatibility.
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ locations: [] });
}
