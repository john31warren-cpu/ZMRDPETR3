-- Workwear&Print core schema: locations, products, product_designs, orders.
-- Every design and every order must belong to exactly one location.
-- Locations with designs or orders cannot be deleted (ON DELETE RESTRICT).
--
-- Note: updated_at columns are not auto-updated on row change; the app or a
-- future migration may add triggers if needed.

-- =============================================================================
-- locations
-- =============================================================================
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- products (minimal; no categories or variants)
-- =============================================================================
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- product_designs (must belong to a location; product optional)
-- =============================================================================
CREATE TABLE product_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID NOT NULL REFERENCES locations(id) ON DELETE RESTRICT,
  product_id UUID REFERENCES products(id) ON DELETE RESTRICT,
  design_json JSONB,
  png_storage_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- orders (must belong to a location; references product and design)
-- =============================================================================
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID NOT NULL REFERENCES locations(id) ON DELETE RESTRICT,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  design_id UUID NOT NULL REFERENCES product_designs(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- Optional: ensure at least one locations row exists before creating designs
-- or orders. Uncomment and run once to seed a test location:
--
-- INSERT INTO locations (slug, name, meta_title, meta_description)
-- VALUES (
--   'farnborough',
--   'Farnborough',
--   NULL,
--   NULL
-- )
-- ON CONFLICT (slug) DO NOTHING;
-- =============================================================================
