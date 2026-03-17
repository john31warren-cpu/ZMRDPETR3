-- Remove location from schema: single domain, no location_id in designs/orders.
-- Strategy: one main domain, city landing pages (/london, /farnborough) share content.
-- Orders and designs no longer reference locations.

-- =============================================================================
-- product_designs – drop location_id
-- =============================================================================
ALTER TABLE product_designs DROP COLUMN IF EXISTS location_id;

-- =============================================================================
-- orders – drop location_id
-- =============================================================================
ALTER TABLE orders DROP COLUMN IF EXISTS location_id;

-- =============================================================================
-- locations – drop table (no longer used)
-- =============================================================================
DROP TABLE IF EXISTS locations;
