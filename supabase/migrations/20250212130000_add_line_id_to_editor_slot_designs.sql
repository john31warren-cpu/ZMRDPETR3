-- Add line_id for per-cart-line edit (each cart line has its own slots 1-3).
-- line_id = cart line id; when null, fallback to sku for backward compat.
ALTER TABLE editor_slot_designs
  ADD COLUMN IF NOT EXISTS line_id TEXT;

-- Allow sku to be null when line_id is set (line_id is primary identifier)
ALTER TABLE editor_slot_designs
  ALTER COLUMN sku DROP NOT NULL;

CREATE INDEX IF NOT EXISTS idx_editor_slot_designs_line_id_slot
  ON editor_slot_designs(line_id, slot)
  WHERE line_id IS NOT NULL;
