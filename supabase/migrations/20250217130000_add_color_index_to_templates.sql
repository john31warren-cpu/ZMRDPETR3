-- Add color_index for C2O (if table was created before this column existed)
ALTER TABLE user_saved_templates
  ADD COLUMN IF NOT EXISTS color_index INTEGER NOT NULL DEFAULT 0;
