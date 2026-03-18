-- Custom order number: sequence + column for human-friendly display.
-- Generated at create-session, available immediately on confirmation page.

CREATE SEQUENCE IF NOT EXISTS order_number_seq START 5919400;

CREATE OR REPLACE FUNCTION get_next_order_number()
RETURNS INTEGER
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT nextval('order_number_seq')::integer;
$$;

ALTER TABLE stripe_orders ADD COLUMN IF NOT EXISTS order_number INTEGER;

CREATE INDEX IF NOT EXISTS idx_stripe_orders_order_number ON stripe_orders(order_number);
