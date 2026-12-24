CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, grp TEXT NOT NULL CHECK (grp IN ('pc','sim')));
CREATE TABLE IF NOT EXISTS stores (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '',
  model TEXT NOT NULL DEFAULT '', category_id TEXT NOT NULL REFERENCES categories(id),
  description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',
  type TEXT NOT NULL CHECK (type IN ('real','referencia','personalizado')),
  dedupe_key TEXT NOT NULL UNIQUE, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS product_specs (
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (product_id, key));
CREATE TABLE IF NOT EXISTS offers (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  store_id INTEGER NOT NULL REFERENCES stores(id),
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  freight_cents INTEGER CHECK (freight_cents >= 0),
  url TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,
  UNIQUE (product_id, store_id));
CREATE TABLE IF NOT EXISTS price_history (
  id INTEGER PRIMARY KEY,
  offer_id INTEGER NOT NULL REFERENCES offers(id) ON DELETE CASCADE,
  price_cents INTEGER NOT NULL, freight_cents INTEGER, recorded_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS compatibility_rules (
  id TEXT PRIMARY KEY, description TEXT NOT NULL, definition TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS update_logs (
  id INTEGER PRIMARY KEY, action TEXT NOT NULL, detail TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS base_items (
  key TEXT PRIMARY KEY, product_id INTEGER NOT NULL, source TEXT NOT NULL, snapshot TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
PRAGMA user_version = 1;
