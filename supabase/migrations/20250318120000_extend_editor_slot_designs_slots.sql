-- Extend editor_slot_designs to support slots 4, 5, 6 (in addition to 1, 2, 3).
-- Drop the original CHECK (slot IN (1,2,3)) and add extended constraint.
ALTER TABLE editor_slot_designs
  DROP CONSTRAINT IF EXISTS editor_slot_designs_slot_check;

ALTER TABLE editor_slot_designs
  ADD CONSTRAINT editor_slot_designs_slot_check
  CHECK (slot IN (1, 2, 3, 4, 5, 6));
