-- user_saved_templates: whole product with all slots as one template.
-- designs_json: array of { slot, position_code, customisation_type, preview_storage_path, design_step1, build_state }
-- Cleanup must protect preview_storage_path from each design in designs_json.

CREATE TABLE user_saved_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_slug TEXT NOT NULL,
  sku TEXT NOT NULL,
  color_name TEXT NOT NULL,
  color_index INTEGER NOT NULL DEFAULT 0,
  name TEXT,
  designs_json JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_user_saved_templates_user_id ON user_saved_templates(user_id);
CREATE INDEX idx_user_saved_templates_user_created ON user_saved_templates(user_id, created_at DESC);

ALTER TABLE user_saved_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_saved_templates_select_policy
  ON user_saved_templates FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY user_saved_templates_insert_policy
  ON user_saved_templates FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY user_saved_templates_update_policy
  ON user_saved_templates FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY user_saved_templates_delete_policy
  ON user_saved_templates FOR DELETE
  USING (auth.uid() = user_id);
