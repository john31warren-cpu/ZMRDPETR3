-- user_stripe_customers: links Supabase user to Stripe Customer for saved cards
CREATE TABLE IF NOT EXISTS user_stripe_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_user_stripe_customers_user ON user_stripe_customers(user_id);
CREATE INDEX IF NOT EXISTS idx_user_stripe_customers_stripe ON user_stripe_customers(stripe_customer_id);

ALTER TABLE user_stripe_customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own stripe customer"
  ON user_stripe_customers
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
