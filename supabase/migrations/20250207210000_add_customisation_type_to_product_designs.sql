-- Store C2O customisation type (print, embroidery, optionally print_1colour) per design.
ALTER TABLE product_designs
  ADD COLUMN IF NOT EXISTS customisation_type TEXT;
