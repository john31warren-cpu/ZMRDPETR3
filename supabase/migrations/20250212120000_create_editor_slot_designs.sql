-- editor_slot_designs: designs from Editor Build Wizard (sku + slot).
-- Stores preview PNG path in Supabase Storage; full build state in JSONB.
-- Session_id nullable for anonymous users / cart binding.

-- =============================================================================
-- Table
-- =============================================================================
CREATE TABLE editor_slot_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK (slot IN (1, 2, 3)),
  png_storage_path TEXT NOT NULL,
  build_state_json JSONB NOT NULL,
  session_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_editor_slot_designs_sku_slot ON editor_slot_designs(sku, slot);
CREATE INDEX idx_editor_slot_designs_created ON editor_slot_designs(created_at);

-- Note: Create storage bucket "design-previews" (public) via Supabase Dashboard
-- or: Storage > New bucket > design-previews, enable public read.
