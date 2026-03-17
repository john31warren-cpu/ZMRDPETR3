-- stripe_orders: orders from Stripe Checkout (workwear cart).
-- Links to editor_slot_designs via line_ids (cart line IDs).

CREATE TABLE stripe_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT NOT NULL UNIQUE,
  stripe_payment_intent_id TEXT,
  line_items JSONB,
  shipping_address JSONB,
  customer_email TEXT,
  amount_total INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'gbp',
  line_ids TEXT[],
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_stripe_orders_session ON stripe_orders(stripe_session_id);
CREATE INDEX idx_stripe_orders_created ON stripe_orders(created_at DESC);
