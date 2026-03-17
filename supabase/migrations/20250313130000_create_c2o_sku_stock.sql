-- C2O SKU stock levels synced from CSV feed (cron).
CREATE TABLE c2o_sku_stock (
  sku TEXT PRIMARY KEY,
  in_stock BOOLEAN NOT NULL DEFAULT false,
  approx_stock_level TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
