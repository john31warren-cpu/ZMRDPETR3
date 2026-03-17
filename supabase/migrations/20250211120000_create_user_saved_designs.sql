-- user_saved_designs: My Designs – saved designs per auth user.
-- RLS ensures users can only access their own designs.

-- =============================================================================
-- Table
-- =============================================================================
CREATE TABLE user_saved_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_slug TEXT NOT NULL,
  sku TEXT NOT NULL,
  color_name TEXT NOT NULL,
  color_index INTEGER NOT NULL,
  customisation_type TEXT NOT NULL,
  position_code TEXT NOT NULL,
  design_step1 TEXT,
  design_json JSONB,
  preview_storage_path TEXT,
  name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- Indexes
-- =============================================================================
CREATE INDEX idx_user_saved_designs_user_id ON user_saved_designs(user_id);
CREATE INDEX idx_user_saved_designs_user_created ON user_saved_designs(user_id, created_at DESC);

-- =============================================================================
-- RLS
-- =============================================================================
ALTER TABLE user_saved_designs ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_saved_designs_select_policy
  ON user_saved_designs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY user_saved_designs_insert_policy
  ON user_saved_designs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY user_saved_designs_update_policy
  ON user_saved_designs FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY user_saved_designs_delete_policy
  ON user_saved_designs FOR DELETE
  USING (auth.uid() = user_id);
