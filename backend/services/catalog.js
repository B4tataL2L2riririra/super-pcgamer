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
  const key = dedupeKey(p);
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

// Aceita o formato interno e também o escrito à mão: nome da categoria, campos em português, preço em reais.
const plainText = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

function reais(value) {
  if (typeof value === 'string') {
    let t = value.replace(/R\$|\s/g, '');
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    value = t === '' ? NaN : Number(t);
  }
  if (!Number.isFinite(value) || value < 0) v.fail('preço: valor inválido.');
  return Math.round(value * 100);
}

function normalize(item) {
  if (!v.isObject(item)) return item;
  const pick = (o, ...keys) => keys.map((k) => o[k]).find((x) => x !== undefined && x !== null && x !== '');
  const offer = (o) => {
    if (!v.isObject(o)) return o;
    const price = pick(o, 'price', 'preco', 'preço'), freight = pick(o, 'freight', 'frete');
    return { ...o, store: pick(o, 'store', 'loja'),
      priceCents: o.priceCents ?? (price === undefined ? undefined : reais(price)),
      freightCents: o.freightCents ?? (freight === undefined ? null : reais(freight)),
      url: pick(o, 'url', 'link') };
  };
  const wanted = plainText(pick(item, 'category', 'categoria'));
  const category = db.prepare('SELECT id, name FROM categories').all()
    .find((c) => plainText(c.id) === wanted || plainText(c.name) === wanted);
  let offers = pick(item, 'offers', 'ofertas') ?? [];
  if (!Array.isArray(offers)) v.fail('offers: deve ser lista.');
  if (!offers.length && pick(item, 'price', 'preco', 'preço', 'priceCents') !== undefined) offers = [item];
  return {
    name: pick(item, 'name', 'nome'), brand: pick(item, 'brand', 'marca'), model: pick(item, 'model', 'modelo'),
    category: category?.id ?? pick(item, 'category', 'categoria'),
    description: pick(item, 'description', 'descricao', 'descrição'),
    image: pick(item, 'image', 'imagem'), type: ((t) => (t === 'produto' ? 'real' : t))(pick(item, 'type', 'tipo') ?? 'personalizado'),
    specs: pick(item, 'specs', 'especificacoes', 'especificações'), offers: offers.map(offer)
  };
}

const dedupeKey = (p) => [p.category, p.brand, p.name, p.model].join('|').toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ');

// Retrato do que a pessoa pode alterar, para saber se ela mexeu no produto.
const fingerprint = (p) => JSON.stringify([p.name, p.brand, p.model, p.category, p.description, p.image, p.type,
  Object.entries(p.specs).sort(([a], [b]) => a.localeCompare(b)),
  p.offers.map((o) => [o.store.toLowerCase(), o.priceCents, o.freightCents, o.url]).sort()]);

// Aplica o catálogo base sem sobrescrever o que é pessoal. base_items lembra o que já veio da base.
function syncBase(list) {
  const result = { added: 0, updated: 0, errors: [], renamed: [], changed: false };
  for (const item of Array.isArray(list) ? list : []) {
    try {
      transaction(() => {
        const source = JSON.stringify(item);
        const data = normalize(item);
        const p = v.product(data);
        const key = typeof item.id === 'string' && item.id ? 'id:' + item.id : dedupeKey(p);
        const seen = db.prepare('SELECT * FROM base_items WHERE key = ?').get(key);
        if (seen && seen.source === source) return;
        const row = seen
          ? db.prepare('SELECT * FROM products WHERE id = ?').get(seen.product_id)
          : db.prepare('SELECT * FROM products WHERE dedupe_key = ?').get(dedupeKey(p));
        const current = row && full(row);
        const apply = (id) => {
          const productId = write(data, id);
          for (const o of current?.offers ?? []) {
            if (!data.offers.some((n) => plainText(n.store) === plainText(o.store))) {
              db.prepare('DELETE FROM offers WHERE id = ?').run(o.id);
            }
          }
          for (const o of data.offers) writeOffer({ ...o, productId });
          return getProduct(productId);
        };
        let snapshot = seen?.snapshot ?? '', productId = seen?.product_id ?? current?.id;
        if (!seen && !current) {
          const created = apply();
          productId = created.id;
          snapshot = fingerprint(created);
          result.added++;
        } else if (seen && current && fingerprint(current) === snapshot) {
          const next = apply(current.id);
          snapshot = fingerprint(next);
          if (next.name !== current.name) result.renamed.push([next.id, current.name, next.name]);
          result.updated++;
        } else if (!seen) {
          // Já existia: adota sem alterar. Só recebe atualizações se for idêntico à base.
          const same = fingerprint(current) === fingerprint({ ...p,
            offers: data.offers.map((o) => ({ ...o, url: o.url ?? '' })) });
          snapshot = same ? fingerprint(current) : '';
        }
        db.prepare('INSERT OR REPLACE INTO base_items (key, product_id, source, snapshot) VALUES (?,?,?,?)')
          .run(key, productId, source, snapshot);
        result.changed = true;
      });
    } catch (error) {
      if (!error.expose) throw error;
      result.errors.push(`${item?.name ?? item?.nome ?? 'item'}: ${error.message}`);
    }
  }
  return result;
}

// Cada item entra inteiro ou não entra. Duplicatas são puladas, nunca sobrescritas.
function importProducts(list) {
  if (!Array.isArray(list) || list.length > 1000) v.fail('Envie "products" como lista de até 1000 itens.');
  const report = { imported: 0, duplicates: [], errors: [] };
  list.forEach((item, index) => {
    try {
      transaction(() => {
        const data = normalize(item);
        const productId = write(data);
        const offers = data.offers ?? [];
        for (const offer of offers) writeOffer({ ...offer, productId });
      });
      report.imported++;
    } catch (error) {
      if (!error.expose) throw error;
      const entry = { item: index + 1, name: String(item?.name ?? item?.nome ?? ''), message: error.message };
      (error.status === 409 ? report.duplicates : report.errors).push(entry);
    }
  });
  log('import', `${report.imported} importados`);
  return report;
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct,
  importProducts, syncBase, saveStore, createOffer, offersOf, deleteOffer, priceHistory };
