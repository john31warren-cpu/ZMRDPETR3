-- Link stripe_orders to Supabase Auth user (optional).
-- Orders are matched by customer_email when user_id is null.
ALTER TABLE stripe_orders
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_stripe_orders_user_id ON stripe_orders(user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_orders_customer_email ON stripe_orders(customer_email);
