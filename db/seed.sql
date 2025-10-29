INSERT INTO users (email, password_hash, name) VALUES
  ('demo@uda.local', '$2b$10$abcdefghijklmnopqrstuv', 'Demo User')
ON CONFLICT (email) DO NOTHING;

INSERT INTO brands (name, slug) VALUES
  ('UdaBrand', 'udabrand')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO categories (name, slug) VALUES
  ('Áo', 'ao'), ('Quần', 'quan')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, brand_id, status)
SELECT 'Áo thun UDA', 'ao-thun-uda', b.id, 'active'::product_status
FROM brands b WHERE b.slug='udabrand'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO product_variants (product_id, sku, price, inventory_qty, attributes)
SELECT p.id, 'SKU-UD-001', 199000, 100, '{"color":"black","size":"M"}'
FROM products p WHERE p.slug='ao-thun-uda'
ON CONFLICT (sku) DO NOTHING;

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id
FROM products p, categories c
WHERE p.slug='ao-thun-uda' AND c.slug='ao'
ON CONFLICT DO NOTHING;
