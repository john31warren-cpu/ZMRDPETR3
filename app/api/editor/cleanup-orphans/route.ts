import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

const BUCKET = "design-previews";
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * @deprecated Cleanup now runs as Supabase Edge Function `cleanup-editor-designs`,
 * scheduled daily via pg_cron at 03:00 UTC. See supabase/functions/cleanup-editor-designs/.
 *
 * This endpoint is kept for backward compatibility / manual triggers during transition.
 * Cleanup orphaned preview files in design-previews bucket.
 * Deletes files older than 24h that have no matching record in editor_slot_designs.
 * Call via cron: GET /api/editor/cleanup-orphans?secret=CRON_SECRET
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const secret = req.nextUrl.searchParams.get("secret");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && secret !== cronSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getServerSupabase();

  const { data: dbPaths, error: dbError } = await supabase
    .from("editor_slot_designs")
    .select("png_storage_path");

  if (dbError) {
    console.error("[cleanup-orphans] DB error:", dbError);
    return NextResponse.json(
      { error: "Failed to fetch design paths" },
      { status: 500 }
    );
  }

  const validPaths = new Set(
    (dbPaths ?? []).map((r) => r.png_storage_path).filter(Boolean)
  );

  const cutoff = Date.now() - MAX_AGE_MS;
  const toDelete: string[] = [];

  async function scanPrefix(prefix: string): Promise<void> {
    const { data: items, error } = await supabase.storage
      .from(BUCKET)
      .list(prefix, { limit: 1000 });
    if (error) throw error;
    for (const item of items ?? []) {
      if (!item.name) continue;
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.id == null) {
        await scanPrefix(path);
      } else {
        if (validPaths.has(path)) continue;
        const createdAt = item.created_at
          ? new Date(item.created_at).getTime()
          : 0;
        if (createdAt > 0 && createdAt < cutoff) {
          toDelete.push(path);
        }
      }
    }
  }

  try {
    await scanPrefix("");
  } catch (listError) {
    console.error("[cleanup-orphans] Storage list error:", listError);
    return NextResponse.json(
      { error: "Failed to list storage files" },
      { status: 500 }
    );
  }

  if (toDelete.length === 0) {
    return NextResponse.json({ deleted: 0, message: "No orphans to delete" });
  }

  const { error: deleteError } = await supabase.storage
    .from(BUCKET)
    .remove(toDelete);

  if (deleteError) {
    console.error("[cleanup-orphans] Delete error:", deleteError);
    return NextResponse.json(
      { error: "Failed to delete orphan files" },
      { status: 500 }
    );
  }

  return NextResponse.json({ deleted: toDelete.length, paths: toDelete });
}
