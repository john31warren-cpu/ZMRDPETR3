-- Add checkout fields for UK embedded checkout (customer details, order notes, delivery method, company).
ALTER TABLE stripe_orders
  ADD COLUMN IF NOT EXISTS customer_name TEXT,
  ADD COLUMN IF NOT EXISTS customer_telephone TEXT,
  ADD COLUMN IF NOT EXISTS order_notes TEXT,
  ADD COLUMN IF NOT EXISTS delivery_method TEXT,
  ADD COLUMN IF NOT EXISTS company_name TEXT;
