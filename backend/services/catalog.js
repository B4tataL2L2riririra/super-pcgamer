const { db } = require('../database/db');
const v = require('../utils/validate');

const now = () => new Date().toISOString();
const log = (action, detail) =>
  db.prepare('INSERT INTO update_logs (action, detail, created_at) VALUES (?, ?, ?)').run(action, detail, now());

function transaction(fn) {
  db.exec('BEGIN');
  try { const result = fn(); db.exec('COMMIT'); return result; }
  catch (error) { db.exec('ROLLBACK'); throw error; }
}

const offersOf = (productId) => db.prepare(`
  SELECT o.id, o.product_id AS productId, s.name AS store, o.price_cents AS priceCents,
         o.freight_cents AS freightCents, o.url, o.updated_at AS updatedAt
  FROM offers o JOIN stores s ON s.id = o.store_id
  WHERE o.product_id = ? ORDER BY o.price_cents`).all(productId);

function full(row) {
  const specs = db.prepare('SELECT key, value FROM product_specs WHERE product_id = ?').all(row.id);
  const { category_id, dedupe_key, updated_at, ...rest } = row;
  return {
    ...rest, category: category_id, updatedAt: updated_at,
    specs: Object.fromEntries(specs.map((s) => [s.key, JSON.parse(s.value)])),
    offers: offersOf(row.id)
  };
}

function getProduct(id) {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(id));
  if (!row) throw new v.HttpError(404, 'Produto não encontrado.');
  return full(row);
}

// Sem frete informado, a ordenação considera só o preço do produto.
function listProducts({ q, category, sort } = {}) {
  const where = [], params = [];
  if (category) { where.push('category_id = ?'); params.push(String(category)); }
  let products = db.prepare(`SELECT * FROM products ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY name`)
    .all(...params).map(full);
  if (q) {
    // Todas as palavras, em nome, marca ou modelo, sem diferenciar acentos.
    const plain = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const terms = plain(String(q)).split(/\s+/).filter(Boolean);
    products = products.filter((p) => {
      const text = plain(`${p.name} ${p.brand} ${p.model}`);
      return terms.every((t) => text.includes(t));
    });
  }
  if (sort === 'price_asc' || sort === 'price_desc') {
    const dir = sort === 'price_asc' ? 1 : -1;
    products.sort((a, b) => {
      const x = a.offers[0]?.priceCents, y = b.offers[0]?.priceCents;
      if (x === undefined || y === undefined) return (x === undefined) - (y === undefined);
      return (x - y) * dir;
    });
  }
  return products;
}

// Cria (sem id) ou substitui (com id). Deve rodar dentro de uma transação.
function write(input, id) {
  const p = v.product(input);
  if (!db.prepare('SELECT 1 FROM categories WHERE id = ?').get(p.category)) v.fail('category: não existe.');
  const key = [p.category, p.brand, p.name, p.model].join('|').toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ');
  const same = db.prepare('SELECT id FROM products WHERE dedupe_key = ?').get(key);
  if (same && same.id !== id) throw new v.HttpError(409, `Possível duplicata do produto ${same.id}.`);
  if (id && p.type === 'referencia' && offersOf(id).length) v.fail('type: produto com oferta não pode virar referência.');
  const values = [p.name, p.brand, p.model, p.category, p.description, p.image, p.type, key, now()];
  if (id) {
    db.prepare(`UPDATE products SET name=?, brand=?, model=?, category_id=?, description=?,
      image=?, type=?, dedupe_key=?, updated_at=? WHERE id=?`).run(...values, id);
    db.prepare('DELETE FROM product_specs WHERE product_id = ?').run(id);
  } else {
    id = Number(db.prepare(`INSERT INTO products (name, brand, model, category_id, description,
      image, type, dedupe_key, updated_at) VALUES (?,?,?,?,?,?,?,?,?)`).run(...values).lastInsertRowid);
  }
  const spec = db.prepare('INSERT INTO product_specs (product_id, key, value) VALUES (?, ?, ?)');
  for (const [k, value] of Object.entries(p.specs)) spec.run(id, k, JSON.stringify(value));
  return id;
}

function saveStore(input) {
  const name = v.text(input?.name, 'name', 80, true);
  db.prepare('INSERT OR IGNORE INTO stores (name) VALUES (?)').run(name);
  return db.prepare('SELECT id, name FROM stores WHERE name = ?').get(name);
}

// Uma oferta por produto e loja: enviar de novo atualiza e guarda o histórico.
function writeOffer(input) {
  if (!v.isObject(input)) v.fail('Oferta inválida.');
  const product = getProduct(input.productId);
  if (product.type === 'referencia') v.fail('Produto de referência não pode ter oferta.');
  const store = saveStore({ name: input.store });
  const price = v.cents(input.priceCents, 'priceCents');
  const freight = input.freightCents == null ? null : v.cents(input.freightCents, 'freightCents');
  const link = v.url(input.url, 'url');
  let date = now();
  if (input.updatedAt) {
    if (Number.isNaN(Date.parse(input.updatedAt))) v.fail('updatedAt: data inválida.');
    date = new Date(input.updatedAt).toISOString();
  }
  const old = product.offers.find((o) => o.store === store.name);
  db.prepare(`INSERT INTO offers (product_id, store_id, price_cents, freight_cents, url, updated_at)
    VALUES (?,?,?,?,?,?) ON CONFLICT (product_id, store_id) DO UPDATE SET
    price_cents=excluded.price_cents, freight_cents=excluded.freight_cents,
    url=excluded.url, updated_at=excluded.updated_at`)
    .run(product.id, store.id, price, freight, link, date);
  const offer = offersOf(product.id).find((o) => o.store === store.name);
  if (!old || old.priceCents !== price || old.freightCents !== freight) {
    db.prepare('INSERT INTO price_history (offer_id, price_cents, freight_cents, recorded_at) VALUES (?,?,?,?)')
      .run(offer.id, price, freight, date);
  }
  return offer;
}

const createProduct = (input) => transaction(() => getProduct(write(input)));
const updateProduct = (id, input) => transaction(() => getProduct(write(input, getProduct(id).id)));
const createOffer = (input) => transaction(() => writeOffer(input));

const priceHistory = (productId) => db.prepare(`
  SELECT s.name AS store, h.price_cents AS priceCents, h.freight_cents AS freightCents, h.recorded_at AS recordedAt
  FROM price_history h JOIN offers o ON o.id = h.offer_id JOIN stores s ON s.id = o.store_id
  WHERE o.product_id = ? ORDER BY h.id DESC LIMIT 50`).all(getProduct(productId).id);

function deleteOffer(id) {
  if (!db.prepare('SELECT 1 FROM offers WHERE id = ?').get(Number(id))) throw new v.HttpError(404, 'Oferta não encontrada.');
  db.prepare('DELETE FROM offers WHERE id = ?').run(Number(id));
  log('delete-offer', String(id));
}

function deleteProduct(id) {
  const p = getProduct(id);
  db.prepare('DELETE FROM products WHERE id = ?').run(p.id);
  log('delete', p.name);
}

// Cada item entra inteiro ou não entra. Duplicatas são puladas, nunca sobrescritas.
function importProducts(list) {
  if (!Array.isArray(list) || list.length > 1000) v.fail('Envie "products" como lista de até 1000 itens.');
  const report = { imported: 0, duplicates: [], errors: [] };
  list.forEach((item, index) => {
    try {
      transaction(() => {
        const productId = write(item);
        const offers = item.offers ?? [];
        if (!Array.isArray(offers)) v.fail('offers: deve ser lista.');
        for (const offer of offers) writeOffer({ ...offer, productId });
      });
      report.imported++;
    } catch (error) {
      if (!error.expose) throw error;
      const entry = { item: index + 1, name: String(item?.name ?? ''), message: error.message };
      (error.status === 409 ? report.duplicates : report.errors).push(entry);
    }
  });
  log('import', `${report.imported} importados`);
  return report;
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct,
  importProducts, saveStore, createOffer, offersOf, deleteOffer, priceHistory };
