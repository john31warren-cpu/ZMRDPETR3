-- stripe_order_lines: cart line details for C2O (product_slug, color, size_breakdown).
-- Populated at checkout create-session; referenced by webhook for C2O submission.

CREATE TABLE stripe_order_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT NOT NULL,
  line_id TEXT NOT NULL,
  product_slug TEXT NOT NULL,
  color_name TEXT,
  color_index INTEGER,
  size_breakdown JSONB NOT NULL,
  representative_sku TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_stripe_order_lines_session ON stripe_order_lines(stripe_session_id);

-- stripe_orders: add C2O columns
ALTER TABLE stripe_orders
  ADD COLUMN IF NOT EXISTS c2o_order_id TEXT,
  ADD COLUMN IF NOT EXISTS c2o_status TEXT,
  ADD COLUMN IF NOT EXISTS c2o_error TEXT;
