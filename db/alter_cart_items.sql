-- ALTER TABLE cart_items
-- ADD COLUMN IF NOT EXISTS line_total INTEGER;
UPDATE cart_items
SET line_total = 2000
WHERE cart_id = 1
  and product_id = 1;