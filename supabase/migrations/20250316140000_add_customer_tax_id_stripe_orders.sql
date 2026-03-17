-- customer_tax_id for C2O (required for delivery to some countries)
ALTER TABLE stripe_orders
  ADD COLUMN IF NOT EXISTS customer_tax_id TEXT;
