// Supabase Edge Function: cleanup-editor-designs
// Deletes old editor_slot_designs records (>24h) and their storage files.
// Preserves files referenced in user_saved_designs.preview_storage_path.
// Requires: SUPABASE_SERVICE_ROLE_KEY (set via supabase secrets)

import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "design-previews";
const MAX_AGE_HOURS = 24;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "authorization, x-client-info, apikey, content-type",
      },
    });
  }

  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  if (!serviceRoleKey || !supabaseUrl) {
    console.error("[cleanup-editor-designs] Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_URL");
    return Response.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  let deletedRecords = 0;
  let deletedFiles = 0;
  let orphanFilesDeleted = 0;

  try {
    // 1. Load protected paths from user_saved_designs and user_saved_templates
    const protectedPaths = new Set<string>();

    const { data: savedPaths, error: savedErr } = await supabase
      .from("user_saved_designs")
      .select("preview_storage_path")
      .not("preview_storage_path", "is", null);

    if (savedErr) {
      console.error("[cleanup-editor-designs] user_saved_designs error:", savedErr);
      return Response.json(
        { error: "Failed to fetch protected paths" },
        { status: 500 }
      );
    }
    for (const r of savedPaths ?? []) {
      if (typeof r.preview_storage_path === "string" && r.preview_storage_path.length > 0) {
        protectedPaths.add(r.preview_storage_path);
      }
    }

    const { data: templates, error: templatesErr } = await supabase
      .from("user_saved_templates")
      .select("designs_json");

    if (!templatesErr && templates) {
      for (const t of templates) {
        const designs = t.designs_json as Array<{ preview_storage_path?: string }> | null;
        if (Array.isArray(designs)) {
          for (const d of designs) {
            if (typeof d.preview_storage_path === "string" && d.preview_storage_path.length > 0) {
              protectedPaths.add(d.preview_storage_path);
            }
          }
        }
      }
    }

    // 2. Find old records in editor_slot_designs (>24h)
    const cutoff = new Date();
    cutoff.setHours(cutoff.getHours() - MAX_AGE_HOURS);
    const cutoffIso = cutoff.toISOString();

    const { data: oldRecords, error: oldErr } = await supabase
      .from("editor_slot_designs")
      .select("id, png_storage_path")
      .lt("created_at", cutoffIso);

    if (oldErr) {
      console.error("[cleanup-editor-designs] editor_slot_designs error:", oldErr);
      return Response.json(
        { error: "Failed to fetch old designs" },
        { status: 500 }
      );
    }

    const records = oldRecords ?? [];

    // 3. For each old record: delete storage file (if not protected), then delete record
    for (const rec of records) {
      const path = rec.png_storage_path;
      if (path && !protectedPaths.has(path)) {
        const { error: delErr } = await supabase.storage
          .from(BUCKET)
          .remove([path]);
        if (delErr) {
          console.warn("[cleanup-editor-designs] Storage delete failed:", path, delErr);
        } else {
          deletedFiles++;
        }
      }

      const { error: delRecErr } = await supabase
        .from("editor_slot_designs")
        .delete()
        .eq("id", rec.id);

      if (delRecErr) {
        console.warn("[cleanup-editor-designs] Record delete failed:", rec.id, delRecErr);
      } else {
        deletedRecords++;
      }
    }

    // 4. (Optional) Delete orphan storage files: no record in editor_slot_designs or user_saved_designs or user_saved_templates, >24h old
    const allDbPaths = new Set<string>(protectedPaths);
    const { data: slotPaths } = await supabase
      .from("editor_slot_designs")
      .select("png_storage_path");
    for (const r of slotPaths ?? []) {
      if (r.png_storage_path) allDbPaths.add(r.png_storage_path);
    }

    async function scanPrefix(prefix: string): Promise<void> {
      const { data: items, error } = await supabase.storage
        .from(BUCKET)
        .list(prefix, { limit: 2000 });
      if (error || !items) return;
      for (const item of items) {
        if (!item.name) continue;
        const path = prefix ? `${prefix}/${item.name}` : item.name;
        if (item.id == null) {
          await scanPrefix(path);
        } else {
          if (allDbPaths.has(path)) continue;
          const createdAt = item.created_at ? new Date(item.created_at).getTime() : 0;
          if (createdAt > 0 && createdAt < cutoff.getTime()) {
            const { error: orphanDelErr } = await supabase.storage
              .from(BUCKET)
              .remove([path]);
            if (!orphanDelErr) {
              orphanFilesDeleted++;
            }
          }
        }
      }
    }

    await scanPrefix("");

    const result = {
      deletedRecords,
      deletedFiles,
      orphanFilesDeleted,
      message: `Deleted ${deletedRecords} records, ${deletedFiles} slot files, ${orphanFilesDeleted} orphan files`,
    };

    console.log("[cleanup-editor-designs]", result);
    return Response.json(result, { status: 200 });
  } catch (err) {
    console.error("[cleanup-editor-designs] Unexpected error:", err);
    return Response.json(
      { error: String(err) },
      { status: 500 }
    );
  }
});
