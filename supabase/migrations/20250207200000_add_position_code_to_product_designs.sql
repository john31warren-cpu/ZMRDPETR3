-- Add C2O position code to product_designs for design-by-position saving.
ALTER TABLE product_designs
  ADD COLUMN IF NOT EXISTS position_code TEXT;
