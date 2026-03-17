-- stripe_orders: add tracking columns for C2O order status (tracking_link when Dispatched)
ALTER TABLE stripe_orders
  ADD COLUMN IF NOT EXISTS tracking_url TEXT,
  ADD COLUMN IF NOT EXISTS tracking_number TEXT;
