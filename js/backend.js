// ARQUIVO GERADO por scripts/build-static.js. Não edite.
window.PCSR_SCHEMA = "CREATE TABLE IF NOT EXISTS categories (\n  id TEXT PRIMARY KEY, name TEXT NOT NULL, grp TEXT NOT NULL CHECK (grp IN ('pc','sim')));\nCREATE TABLE IF NOT EXISTS stores (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE);\nCREATE TABLE IF NOT EXISTS products (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '',\n  model TEXT NOT NULL DEFAULT '', category_id TEXT NOT NULL REFERENCES categories(id),\n  description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',\n  type TEXT NOT NULL CHECK (type IN ('real','referencia','personalizado')),\n  dedupe_key TEXT NOT NULL UNIQUE, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS product_specs (\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (product_id, key));\nCREATE TABLE IF NOT EXISTS offers (\n  id INTEGER PRIMARY KEY,\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  store_id INTEGER NOT NULL REFERENCES stores(id),\n  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),\n  freight_cents INTEGER CHECK (freight_cents >= 0),\n  url TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,\n  UNIQUE (product_id, store_id));\nCREATE TABLE IF NOT EXISTS price_history (\n  id INTEGER PRIMARY KEY,\n  offer_id INTEGER NOT NULL REFERENCES offers(id) ON DELETE CASCADE,\n  price_cents INTEGER NOT NULL, freight_cents INTEGER, recorded_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS compatibility_rules (\n  id TEXT PRIMARY KEY, description TEXT NOT NULL, definition TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS update_logs (\n  id INTEGER PRIMARY KEY, action TEXT NOT NULL, detail TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS base_items (\n  key TEXT PRIMARY KEY, product_id INTEGER NOT NULL, source TEXT NOT NULL, snapshot TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);\nPRAGMA user_version = 1;\n";
window.PCSR_DATA = {"data/categories.json":[{"id":"cpu","name":"Processador","grp":"pc"},{"id":"motherboard","name":"Placa-mãe","grp":"pc"},{"id":"gpu","name":"Placa de vídeo","grp":"pc"},{"id":"ram","name":"Memória RAM","grp":"pc"},{"id":"ssd","name":"SSD","grp":"pc"},{"id":"storage","name":"Armazenamento adicional","grp":"pc"},{"id":"psu","name":"Fonte","grp":"pc"},{"id":"case","name":"Gabinete","grp":"pc"},{"id":"cooler","name":"Cooler","grp":"pc"},{"id":"fan","name":"Ventoinhas","grp":"pc"},{"id":"monitor","name":"Monitor","grp":"pc"},{"id":"keyboard","name":"Teclado","grp":"pc"},{"id":"mouse","name":"Mouse","grp":"pc"},{"id":"headset","name":"Headset","grp":"pc"},{"id":"peripheral","name":"Outros periféricos","grp":"pc"},{"id":"wheel","name":"Volante","grp":"sim"},{"id":"base-dd","name":"Base Direct Drive","grp":"sim"},{"id":"base-belt-gear","name":"Base por correia ou engrenagem","grp":"sim"},{"id":"pedals","name":"Pedais","grp":"sim"},{"id":"pedals-loadcell","name":"Pedais com Load Cell","grp":"sim"},{"id":"shifter","name":"Câmbio","grp":"sim"},{"id":"handbrake","name":"Freio de mão","grp":"sim"},{"id":"cockpit","name":"Cockpit","grp":"sim"},{"id":"seat","name":"Banco","grp":"sim"},{"id":"mount","name":"Suportes","grp":"sim"},{"id":"ultrawide","name":"Ultrawide","grp":"sim"},{"id":"triple","name":"Triple Screen","grp":"sim"},{"id":"vr","name":"VR","grp":"sim"},{"id":"motion","name":"Sistema de movimento","grp":"sim"},{"id":"sim-accessory","name":"Acessórios","grp":"sim"}],"data/catalogo.json":{"version":1,"products":[{"id":"cpu-100-100000927box","name":"AMD Ryzen 5 5600","brand":"AMD","model":"100-100000927BOX","category":"cpu","description":"Processador desktop Zen 3 de 6 núcleos e 12 threads.","image":"","specs":{"socket":"AM4","cores":6,"threads":12,"base_clock_ghz":3.5,"boost_clock_ghz":4.4,"tdp_w":65},"type":"real"},{"id":"motherboard-b550m-ds3h-rev.-1.5","name":"Gigabyte B550M DS3H","brand":"Gigabyte","model":"B550M DS3H (Rev. 1.5)","category":"motherboard","description":"Placa-mãe mATX com chipset AMD B550 e memória DDR4.","image":"","specs":{"socket":"AM4","chipset":"B550","form_factor":"mATX","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"m2_slots":2},"type":"real"},{"id":"gpu-11324-01-20g","name":"Sapphire Pulse Radeon RX 7600 8GB","brand":"Sapphire","model":"11324-01-20G","category":"gpu","description":"Placa de vídeo Radeon RX 7600 com 8 GB GDDR6.","image":"","specs":{"vram_gb":8,"memory_type":"GDDR6","length_mm":240,"pcie_8pin":1,"pcie_16pin":0,"recommended_psu_w":550,"board_power_w":185},"type":"real"},{"id":"ram-kf432c16bbk2-16","name":"Kingston FURY Beast 16GB (2x8GB) DDR4 3200 CL16","brand":"Kingston","model":"KF432C16BBK2/16","category":"ram","description":"Kit de memória DDR4 com dois módulos de 8 GB, perfil XMP.","image":"","specs":{"capacity_gb":16,"modules":2,"module_capacity_gb":8,"memory_type":"DDR4","speed_mhz":3200,"cas_latency":16,"voltage_v":1.35},"type":"real"},{"id":"psu-mag-a650bn","name":"MSI MAG A650BN 650W 80 Plus Bronze","brand":"MSI","model":"MAG A650BN","category":"psu","description":"Fonte ATX de 650 W com certificação 80 Plus Bronze.","image":"","specs":{"watts":650,"efficiency":"80 Plus Bronze","form_factor":"ATX","pcie_8pin":2,"pcie_16pin":0,"sata_connectors":5},"type":"real"},{"id":"ssd-snv2s-1000g","name":"Kingston NV2 1TB NVMe PCIe 4.0","brand":"Kingston","model":"SNV2S/1000G","category":"ssd","description":"SSD M.2 2280 NVMe PCIe 4.0 x4 de 1 TB.","image":"","specs":{"capacity_gb":1000,"interface":"M.2 2280","protocol":"NVMe","pcie_generation":4,"pcie_lanes":4,"read_mbps":3500,"write_mbps":2100},"type":"real"},{"id":"cooler-deepcool-ak400","name":"DeepCool AK400","brand":"DeepCool","model":"R-AK400-BKNNMN-G-1","category":"cooler","description":"","image":"","specs":{"sockets":"AM4,AM5,LGA1700","height_mm":155},"type":"real"},{"id":"case-corsair-4000d-airflow","name":"Corsair 4000D Airflow (preto)","brand":"Corsair","model":"CC-9011200-WW","category":"case","description":"","image":"","specs":{"form_factors":"ATX,mATX,ITX","max_gpu_mm":360,"max_cooler_mm":170},"type":"real"}]},"data/lojas.json":[{"id":"mercadolivre","nome":"Mercado Livre","busca":"https://lista.mercadolivre.com.br/{q}"},{"id":"amazon","nome":"Amazon","busca":"https://www.amazon.com.br/s?k={q}"},{"id":"kabum","nome":"KaBuM!","busca":"https://www.kabum.com.br/busca/{q}"},{"id":"pichau","nome":"Pichau","busca":"https://www.pichau.com.br/search?q={q}"},{"id":"terabyte","nome":"Terabyte","busca":"https://www.terabyteshop.com.br/busca?str={q}"}],"package.json":{"version":"0.2.0"}};
window.PCSR_MODULES = {
"backend/database/db.js": function (module, exports, require, process, __dirname) {
// SQLite nativo do Node (node:sqlite): nada para compilar.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'app.db');
if (DB_PATH !== ':memory:') fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON');
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

function checkConnection() {
  return db.prepare('SELECT 1 AS ok').get().ok === 1;
}

module.exports = { db, checkConnection };

},
"backend/database/seed.js": function (module, exports, require, process, __dirname) {
const { db } = require('./db');
const categories = require('../../data/categories.json');
const STORES = ['KaBuM!', 'Pichau', 'Terabyte', 'Amazon Brasil', 'Mercado Livre'];

// Pode rodar várias vezes: não duplica nada.
function seedBase() {
  const cat = db.prepare('INSERT OR IGNORE INTO categories (id, name, grp) VALUES (?, ?, ?)');
  for (const c of categories) cat.run(c.id, c.name, c.grp);
  const store = db.prepare('INSERT OR IGNORE INTO stores (name) VALUES (?)');
  for (const name of STORES) store.run(name);
}

module.exports = { seedBase };

if (require.main === module) {
  seedBase();
  const { syncBase } = require('../services/catalog');
  console.log(syncBase(require('../../data/catalogo.json').products));
}

},
"backend/utils/validate.js": function (module, exports, require, process, __dirname) {
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; this.expose = true; }
}
const fail = (message) => { throw new HttpError(400, message); };
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function text(value, field, max, required = false) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') fail(`${field}: deve ser texto.`);
  value = value.trim();
  if (required && !value) fail(`${field}: obrigatório.`);
  if (value.length > max) fail(`${field}: máximo de ${max} caracteres.`);
  return value;
}

function url(value, field) {
  const v = text(value, field, 500);
  if (v && !/^https?:\/\//i.test(v)) fail(`${field}: use um endereço http(s).`);
  return v;
}

function cents(value, field) {
  if (!Number.isSafeInteger(value) || value < 0) fail(`${field}: inteiro em centavos, 0 ou mais.`);
  return value;
}

// Especificações numéricas aceitam "750", "750 W" ou "8,5 Nm". O que não for número vira "sem dado".
const UNITS = { watts: 'w', recommended_psu_w: 'w', tdp_w: 'w', max_tdp_w: 'w', length_mm: 'mm', max_gpu_mm: 'mm',
  height_mm: 'mm', max_cooler_mm: 'mm', torque_nm: 'nm', max_torque_nm: 'nm', capacity_gb: 'gb', max_memory_gb: 'gb',
  modules: '', memory_slots: '', m2_slots: '', sata_ports: '', pcie_8pin: '', pcie_16pin: '', score: '' };
function num(value, unit = '') {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? value : undefined;
  if (typeof value !== 'string') return undefined;
  const match = value.trim().match(/^(\d+(?:[.,]\d+)?)\s*([a-z]*)$/i);
  if (!match || (match[2] && match[2].toLowerCase() !== unit)) return undefined;
  return Number(match[1].replace(',', '.'));
}

function product(input) {
  if (!isObject(input)) fail('Produto inválido.');
  const image = text(input.image, 'image', 500);
  if (image && !/^(https?:\/\/|assets\/)/i.test(image)) fail('image: use http(s) ou assets/.');
  const specs = input.specs ?? {};
  if (!isObject(specs) || Object.keys(specs).length > 50) fail('specs: objeto com até 50 itens.');
  for (const [k, v] of Object.entries(specs)) {
    if (k.length > 60 || !['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200 ||
        (typeof v === 'number' && !Number.isFinite(v))) {
      fail(`specs.${k.slice(0, 60)}: valor inválido.`);
    }
  }
  const clean = Object.fromEntries(Object.entries(specs).map(([k, value]) =>
    [k, Object.hasOwn(UNITS, k) ? num(value, UNITS[k]) ?? value : value]));
  if (!['real', 'referencia', 'personalizado'].includes(input.type)) {
    fail('type: use real, referencia ou personalizado.');
  }
  return {
    name: text(input.name, 'name', 150, true),
    brand: text(input.brand, 'brand', 80),
    model: text(input.model, 'model', 100),
    category: text(input.category, 'category', 40, true),
    description: text(input.description, 'description', 1000),
    image, specs: clean, type: input.type
  };
}

module.exports = { HttpError, fail, isObject, text, url, cents, product, num };

},
"backend/middleware/errors.js": function (module, exports, require, process, __dirname) {
function notFound(req, res) {
  res.status(404).json({ error: 'Rota não encontrada.' });
}

// O Express reconhece o tratador de erros pelos 4 parâmetros.
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.expose && err.status === status && err.type === undefined
      ? err.message
      : status === 413 ? 'Arquivo grande demais (máximo 1 MB).'
      : status < 500 ? 'Requisição inválida.' : 'Erro interno do servidor.'
  });
}

module.exports = { notFound, errorHandler };

},
"backend/router.js": function (module, exports, require, process, __dirname) {
// Roteador mínimo das rotas /api: usado pelo site (js/local-api.js) e pelos testes.
const errors = require('./middleware/errors');

function Router() {
  const routes = [];
  const add = (method) => (path, handler) => routes.push({ method, path, handler });
  return { routes, get: add('GET'), post: add('POST'), put: add('PUT'), delete: add('DELETE') };
}

const allRoutes = (system, catalog, builder) =>
  [['', system], ['', catalog], ['/builder', builder]]
    .flatMap(([prefix, router]) => router.routes.map((r) => ({ ...r, path: prefix + r.path })));

function dispatch(routes, url, options = {}) {
  const { pathname, searchParams } = new URL(url, 'http://local');
  const method = (options.method || 'GET').toUpperCase();
  const path = pathname.slice('/api'.length);
  let status = 200, body = null;
  const res = {
    status(code) { status = code; return res; },
    json(value) { body = JSON.stringify(value); return res; },
    end() { return res; }
  };
  const req = { params: {}, query: Object.fromEntries(searchParams), body: undefined };
  try {
    if (options.body) {
      try { req.body = JSON.parse(options.body); }
      catch { throw Object.assign(new Error('JSON'), { status: 400, type: 'entity.parse.failed' }); }
    }
    const route = routes.find((r) => {
      if (r.method !== method) return false;
      const names = [];
      const pattern = r.path.replace(/:(\w+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
      const match = path.match(new RegExp(`^${pattern}$`));
      if (match) names.forEach((n, i) => { req.params[n] = decodeURIComponent(match[i + 1]); });
      return !!match;
    });
    if (route) route.handler(req, res);
    else errors.notFound(req, res);
  } catch (error) { errors.errorHandler(error, req, res); }
  return { status, body: status === 204 ? null : body, method, path };
}

module.exports = { Router, allRoutes, dispatch };

},
"backend/services/catalog.js": function (module, exports, require, process, __dirname) {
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

},
"backend/services/compatibility.js": function (module, exports, require, process, __dirname) {
// Regras explícitas. Sem dado suficiente, o resultado é "nao_verificada".
const { num } = require('../utils/validate');
const has = (...v) => v.every((x) => x !== undefined && x !== '');
// Grafias equivalentes: "Micro-ATX" = "mATX", "Mini ITX" = "ITX".
const form = (v) => String(v).toUpperCase().replace(/[\s_-]/g, '').replace(/^(MICRO|U|µ)ATX$/, 'MATX').replace(/^MINIITX$/, 'ITX');
const list = (v) => String(v).split(',').map((x) => x.trim().toUpperCase()).filter(Boolean);
const drive = (v) => {
  const s = String(v ?? '').toUpperCase().replace(/\s/g, '');
  return /^(M\.?2|NVME)/.test(s) ? 'M.2' : /^SATA/.test(s) ? 'SATA' : '';
};
const same = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

// parts: { categoria: specs }
function check(parts) {
  const results = [];
  const add = (rule, ok, good, bad, missing) => results.push({
    rule, status: ok === null ? 'nao_verificada' : ok ? 'compativel' : 'incompativel',
    message: ok === null ? `Faltam dados: ${missing}.` : ok ? good : bad
  });
  const { cpu, motherboard: mb, ram, gpu, psu, case: box, cooler } = parts;
  // Compara números; sem número válido dos dois lados, fica "não verificada".
  const limit = (rule, a, b, unit, good, bad, missing) => {
    const x = num(a, unit), y = num(b, unit);
    add(rule, x === undefined || y === undefined ? null : x <= y, good, bad(x, y), missing);
  };

  if (cpu && mb) add('Socket', has(cpu.socket, mb.socket) ? same(cpu.socket, mb.socket) : null,
    `Processador e placa-mãe usam ${mb.socket}.`, `Processador ${cpu.socket}, placa-mãe ${mb.socket}.`, 'socket');
  if (ram && mb) add('Memória', has(ram.memory_type, mb.memory_type) ? same(ram.memory_type, mb.memory_type) : null,
    `Memória e placa-mãe são ${mb.memory_type}.`, `Memória ${ram.memory_type}, placa-mãe ${mb.memory_type}.`, 'memory_type');
  if (mb && box) add('Formato', has(mb.form_factor, box.form_factors) ? list(box.form_factors).map(form).includes(form(mb.form_factor)) : null,
    `O gabinete aceita ${mb.form_factor}.`, `O gabinete não aceita ${mb.form_factor}.`, 'form_factor e form_factors');
  if (gpu && box) limit('Tamanho da placa de vídeo', gpu.length_mm, box.max_gpu_mm, 'mm',
    'A placa de vídeo cabe no gabinete.', (x, y) => `Placa de ${x} mm, limite de ${y} mm.`, 'length_mm e max_gpu_mm');
  // Regras opcionais: só aparecem quando algum dos lados informa o dado.
  const optional = (a, b) => has(a) || has(b);
  if (ram && mb && optional(ram.capacity_gb && mb.max_memory_gb, mb.max_memory_gb)) limit('Capacidade de memória', ram.capacity_gb, mb.max_memory_gb, 'gb',
    'A placa-mãe aceita essa capacidade de memória.', (x, y) => `Memória de ${x} GB, a placa-mãe aceita até ${y} GB.`, 'capacity_gb e max_memory_gb');
  if (ram && mb && optional(ram.modules && mb.memory_slots)) limit('Encaixes de memória', ram.modules, mb.memory_slots, '',
    'Há encaixes para todos os módulos de memória.', (x, y) => `${x} módulos para ${y} encaixes.`, 'modules e memory_slots');
  if (cpu && cooler && optional(cooler.max_tdp_w)) limit('Capacidade do cooler', cpu.tdp_w, cooler.max_tdp_w, 'w',
    'O cooler dá conta do TDP do processador.', (x, y) => `Processador de ${x} W, cooler indicado até ${y} W.`, 'tdp_w e max_tdp_w');
  if (cpu && gpu && psu && optional(gpu.tdp_w)) {
    const a = num(cpu.tdp_w, 'w'), b = num(gpu.tdp_w, 'w'), w = num(psu.watts, 'w');
    const draw = a === undefined || b === undefined ? undefined : a + b + 100;
    add('Consumo estimado', draw === undefined || w === undefined ? null : w >= draw,
      `Consumo estimado de ${draw} W (processador + placa de vídeo + 100 W para o resto); fonte de ${w} W.${w < draw * 1.2 ? ' A folga é menor que 20%.' : ''}`,
      `Consumo estimado de ${draw} W para uma fonte de ${w} W.`, 'tdp_w e watts');
  }
  if (gpu && psu) {
    limit('Potência da fonte', gpu.recommended_psu_w, psu.watts, 'w', 'A fonte atende a potência recomendada para a placa de vídeo.',
      (x, y) => `Fonte de ${y} W, recomendado ${x} W.`, 'watts e recommended_psu_w');
    const keys = ['pcie_8pin', 'pcie_16pin'];
    const known = keys.every((k) => num(gpu[k]) !== undefined && num(psu[k]) !== undefined);
    add('Conectores da fonte', known ? keys.every((k) => num(psu[k]) >= num(gpu[k])) : null,
      'A fonte tem os conectores que a placa de vídeo pede.',
      'A fonte não tem conectores suficientes para a placa de vídeo.', 'pcie_8pin e pcie_16pin');
  }
  if (cpu && cooler) add('Cooler e processador', has(cpu.socket, cooler.sockets) ? list(cooler.sockets).includes(String(cpu.socket).toUpperCase()) : null,
    `O cooler suporta ${cpu.socket}.`, `O cooler não lista o socket ${cpu.socket}.`, 'sockets');
  if (cooler && box) limit('Altura do cooler', cooler.height_mm, box.max_cooler_mm, 'mm', 'O cooler cabe no gabinete.',
    (x, y) => `Cooler de ${x} mm, limite de ${y} mm.`, 'height_mm e max_cooler_mm (radiadores não são verificados)');

  const drives = [parts.ssd, parts.storage].filter(Boolean);
  if (mb && drives.length) {
    const count = (kind) => drives.filter((d) => drive(d.interface) === kind).length;
    const known = drives.every((d) => drive(d.interface)) &&
      (!count('M.2') || num(mb.m2_slots) !== undefined) && (!count('SATA') || num(mb.sata_ports) !== undefined);
    add('Armazenamento', known ? count('M.2') <= (num(mb.m2_slots) ?? 0) && count('SATA') <= (num(mb.sata_ports) ?? 0) : null,
      'A placa-mãe tem encaixes para o armazenamento.', 'Faltam encaixes na placa-mãe.', 'interface, m2_slots e sata_ports');
  }
  const bases = [parts['base-dd'], parts['base-belt-gear']].filter(Boolean);
  if (bases.length > 1) add('Base do volante', false, '', 'Há duas bases selecionadas; escolha só uma.');
  if (parts.pedals && parts['pedals-loadcell']) add('Pedais', false, '', 'Há dois conjuntos de pedais selecionados; escolha só um.');
  const base = bases.length === 1 ? bases[0] : null, { wheel, cockpit } = parts;
  if (base && wheel) add('Encaixe do volante', has(base.quick_release, wheel.quick_release) ? same(base.quick_release, wheel.quick_release) : null,
    'Volante e base usam o mesmo encaixe.', 'Volante e base usam encaixes diferentes.', 'quick_release');
  if (base && cockpit) limit('Torque no cockpit', base.torque_nm, cockpit.max_torque_nm, 'nm', 'O cockpit suporta o torque da base.',
    (x, y) => `Base de ${x} Nm, cockpit suporta ${y} Nm.`, 'torque_nm e max_torque_nm');
  return results;
}

module.exports = { check };

},
"backend/services/recommend.js": function (module, exports, require, process, __dirname) {
// Recomendação: entre as montagens compatíveis que cabem no orçamento, procura a de maior valor.
// Cada categoria tem uma fatia de referência do orçamento; gastar além dela rende cada vez menos.
const { check } = require('./compatibility');
const { num } = require('../utils/validate');

const LEVELS = ['basico', 'intermediario', 'avancado', 'entusiasta', 'profissional'];
const levelOf = (v) => LEVELS.indexOf(String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase());
// Itens que o simulador apenas recomenda: entram só se couberem no orçamento.
const extrasFor = (modality, cockpit) => [
  ...(['rally', 'drift', 'stock'].includes(modality) ? [['shifter', 3]] : []),
  ...(['rally', 'drift'].includes(modality) ? [['handbrake', 2]] : []),
  ...(cockpit === 'modular' ? [['seat', 3], ['mount', 2]] : [])];

// [categorias, fatia de referência dentro do grupo]
const PC = [['cpu', 20], ['gpu', 36], ['motherboard', 11], ['ram', 8], ['ssd', 7], ['psu', 7], ['case', 5], ['monitor', 14]];
const SIM = [['base-dd,base-belt-gear', 32], ['wheel', 13], ['pedals,pedals-loadcell', 22], ['cockpit', 18]];
// Multiplicadores de cada estratégia.
const BOOST = {
  desempenho: { gpu: 1.5, cpu: 1.3 },
  simulacao: { sim: 1.6, monitor: 1.3 }
};
const NOTES = {
  auto: 'Automático: o orçamento é dividido pela importância de cada peça (placa de vídeo e processador primeiro no PC; base e pedais no simulador).',
  desempenho: 'Desempenho: processador e placa de vídeo recebem uma fatia maior.',
  equilibrio: 'Equilíbrio: PC e simulador recebem fatias iguais do orçamento.',
  simulacao: 'Simulação: equipamentos do simulador e monitor recebem uma fatia maior.'
};

function slotsFor(type, cockpit) {
  const slots = [];
  const add = (grp, list) => list.forEach(([cats, weight]) => slots.push({ grp, cats: cats.split(','), weight }));
  if (type !== 'sim') add('pc', PC);
  if (type !== 'pc') add('sim', SIM.filter(([c]) => c !== 'cockpit' || cockpit !== 'personalizado'));
  if (type === 'sim') add('sim', [['ultrawide,triple,vr', 16]]);
  return slots;
}

// Mesmas regras do configurador. Itens repetidos na categoria também são conferidos.
function violations(kept, picks) {
  const list = [...kept, ...picks.filter((p) => p && !p.none)];
  const parts = Object.fromEntries(list.map((c) => [c.category, c.specs]));
  const results = check(parts);
  for (const c of list) {
    if (parts[c.category] !== c.specs) results.push(...check({ ...parts, [c.category]: c.specs }));
  }
  return results;
}
const incompatible = (results) => results.filter((r) => r.status === 'incompativel');
const compatible = (kept, picks) => !incompatible(violations(kept, picks)).length;
const messages = (results) => [...new Set(results.map((r) => `${r.rule}: ${r.message}`))];
const priced = (products, cats) => products
  .filter((p) => cats.includes(p.category) && p.offers.length && p.type !== 'referencia')
  .map((p) => ({ productId: p.id, name: p.name, category: p.category, specs: p.specs, priceCents: p.offers[0].priceCents }))
  .sort((a, b) => a.priceCents - b.priceCents);

const scoreOf = (o) => { const n = num(o.specs.score); return n > 0 && n <= 100 ? n : 0; };

// Valor de cada opção, de 0 a ~1,3. Com "score" (2 ou mais na categoria), vale o desempenho; quem não tem
// nota recebe uma estimada pelo preço. Sem notas, o preço é comparado à fatia da categoria: até ela
// o ganho é alto, acima dela é pequeno (um gabinete caro não passa na frente de uma placa de vídeo).
function rate(options, target) {
  const scored = options.filter((o) => scoreOf(o)).sort((a, b) => a.priceCents - b.priceCents);
  if (scored.length < 2) {
    for (const o of options) {
      const x = o.priceCents / Math.max(target, 1);
      o.utility = x <= 1 ? Math.sqrt(x) : 1 + 0.15 * Math.min(Math.sqrt(x - 1), 2);
    }
    return false;
  }
  const estimate = (price) => {
    const high = scored.findIndex((o) => o.priceCents >= price);
    if (high === 0) return scoreOf(scored[0]) * price / Math.max(scored[0].priceCents, 1);
    if (high < 0) return scoreOf(scored[scored.length - 1]);
    const a = scored[high - 1], b = scored[high];
    return scoreOf(a) + (scoreOf(b) - scoreOf(a)) * (price - a.priceCents) / Math.max(b.priceCents - a.priceCents, 1);
  };
  for (const o of options) o.utility = Math.sqrt((scoreOf(o) || estimate(o.priceCents)) / 100) * 1.15;
  return true;
}

// Processador e placa de vídeo muito desiguais (mais de 25 pontos) perdem valor.
function bottleneck(kept, picks) {
  const list = [...kept, ...picks.filter(Boolean)];
  const a = list.find((c) => c.category === 'cpu'), b = list.find((c) => c.category === 'gpu');
  if (!a || !b || !scoreOf(a) || !scoreOf(b)) return 0;
  return Math.max(0, Math.abs(scoreOf(a) - scoreOf(b)) - 25) / 100 * 0.4;
}

// Maior valor dentro do limite: trocas simples e em par (ex.: processador + placa-mãe) e depois
// busca com poda. Devolve se a busca foi completa (resultado comprovadamente o melhor).
function optimize(slots, kept, start, limit) {
  // Entre valores iguais, prefere menos dados faltando e menor preço.
  const worth = (picks) => {
    const found = violations(kept, picks);
    if (incompatible(found).length) return -Infinity;
    return picks.reduce((s, p, i) => s + slots[i].weight * p.utility, 0) - bottleneck(kept, picks) -
      0.002 * found.filter((r) => r.status === 'nao_verificada').length;
  };
  const costOf = (picks) => picks.reduce((s, p) => s + p.priceCents, 0);
  let best = start.slice(), bestValue = worth(best), bestCost = costOf(best), checks = 0;
  const consider = (picks) => {
    const cost = costOf(picks);
    if (cost > limit || checks > 120000) return false;
    checks++;
    const value = worth(picks);
    if (value > bestValue + 1e-9 || (value > bestValue - 1e-9 && cost < bestCost)) {
      best = picks.slice(); bestValue = value; bestCost = cost;
      return true;
    }
    return false;
  };
  const gain = (i, o) => slots[i].weight * (o.utility - best[i].utility);
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < slots.length; i++) {
      for (const o of slots[i].options) {
        const next = best.slice(); next[i] = o;
        if (consider(next)) improved = true;
      }
    }
    if (improved) continue;
    for (let i = 0; i < slots.length && !improved; i++) {
      for (let j = i + 1; j < slots.length && !improved; j++) {
        for (const a of slots[i].options) {
          for (const b of slots[j].options) {
            if (gain(i, a) + gain(j, b) <= 0) continue;
            const next = best.slice(); next[i] = a; next[j] = b;
            if (consider(next)) improved = true;
          }
        }
      }
    }
  }

  // Limite superior: cada troca da fronteira custo x valor, da mais rentável à menos.
  const order = slots.map((_, i) => i).sort((a, b) => slots[b].weight - slots[a].weight);
  const steps = [], floor = [], base = [];
  order.forEach((i, depth) => {
    const points = slots[i].options.map((o) => [o.priceCents, slots[i].weight * o.utility])
      .sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const hull = [points[0]];
    for (const p of points.slice(1)) {
      if (p[1] <= hull[hull.length - 1][1]) continue;
      while (hull.length > 1) {
        const [x1, y1] = hull[hull.length - 2], [x2, y2] = hull[hull.length - 1];
        if ((y2 - y1) * (p[0] - x1) <= (p[1] - y1) * (x2 - x1)) hull.pop(); else break;
      }
      hull.push(p);
    }
    floor[depth] = hull[0][0];
    base[depth] = hull[0][1];
    for (let k = 1; k < hull.length; k++) steps.push({ depth, cost: hull[k][0] - hull[k - 1][0], value: hull[k][1] - hull[k - 1][1] });
  });
  steps.sort((a, b) => b.value / Math.max(b.cost, 1) - a.value / Math.max(a.cost, 1));
  const bound = (depth, left) => {
    let value = 0;
    for (let d = depth; d < order.length; d++) { left -= floor[d]; value += base[d]; }
    if (left < 0) return -Infinity;
    for (const step of steps) {
      if (step.depth < depth) continue;
      if (step.cost > left) return value + step.value * left / step.cost;
      left -= step.cost; value += step.value;
    }
    return value;
  };
  const picks = new Array(slots.length);
  let nodes = 0, complete = true;
  const walk = (depth, cost, value) => {
    if (depth === order.length) { consider(picks); return; }
    const i = order[depth];
    for (const option of slots[i].ranked) {
      if (++nodes > 60000 || checks > 120000) { complete = false; return; }
      const total = cost + option.priceCents, sum = value + slots[i].weight * option.utility;
      if (total > limit || sum + bound(depth + 1, limit - total) <= bestValue + 1e-9) continue;
      picks[i] = option;
      if (compatible(kept, picks)) walk(depth + 1, total, sum);
      picks[i] = undefined;
    }
  };
  walk(0, 0, 0);
  return { picks: best, complete };
}

// current: peças do projeto. Só as com keep === false podem ser substituídas.
function recommend(products, { type, cockpit, modality, level, strategy = 'auto', budgetCents, current = [] }) {
  const all = slotsFor(type, cockpit);
  const kept = current.filter((c) => c.keep !== false);
  // Peça desmarcada que não terá substituta continua no projeto, então também vale como mantida.
  for (;;) {
    const open = all.filter((slot) => !kept.some((k) => slot.cats.includes(k.category)) && priced(products, slot.cats).length);
    const stay = current.filter((c) => !kept.includes(c) && !open.some((slot) => slot.cats.includes(c.category)));
    if (!stay.length) break;
    kept.push(...stay);
  }

  const extras = type === 'pc' ? [] : extrasFor(modality, cockpit)
    .filter(([c]) => !current.some((i) => i.category === c));
  const missing = [], blocked = [], slots = [], above = [];
  const fail = (message) => ({ ok: false, missing, message });
  const conflicts = incompatible(violations(kept, []));
  if (conflicts.length) {
    return fail(`As peças mantidas já são incompatíveis entre si. ${messages(conflicts).join(' ')} Desmarque uma delas.`);
  }
  for (const slot of all) {
    if (kept.some((k) => slot.cats.includes(k.category))) continue;
    const options = priced(products, slot.cats);
    if (!options.length) { missing.push(slot.cats.join(' ou ')); continue; }
    let fitting = options.filter((o) => compatible(kept, [o]));
    if (!fitting.length) blocked.push(slot.cats.join(' ou '));
    // Nível do simulador é um teto; se nada couber nele, considera os de cima e avisa.
    const max = levelOf(level);
    if (slot.grp === 'sim' && max >= 0 && fitting.length) {
      const within = fitting.filter((o) => levelOf(o.specs.level) <= max);
      if (within.length) fitting = within; else above.push(slot.cats.join(' ou '));
    }
    slots.push({ ...slot, options: fitting });
  }
  for (const [category, weight] of extras) {
    const options = priced(products, [category]).filter((o) => compatible(kept, [o]));
    if (!options.length) continue;
    const none = { none: true, category: '', specs: {}, priceCents: 0, utility: 0 };
    slots.push({ grp: 'sim', cats: [category], weight, options: [none, ...options] });
  }
  if (blocked.length) return fail(`Não há opção compatível com as peças mantidas para: ${blocked.join(', ')}.`);

  // Combinação compatível mais barata (opções em ordem de preço, com poda).
  const rest = slots.map((_, i) => slots.slice(i).reduce((s, slot) => s + slot.options[0].priceCents, 0)).concat(0);
  let cheapest = null, cheapestCost = Infinity, tries = 0;
  const trial = [];
  const walk = (i, cost) => {
    if (i === slots.length) { cheapest = trial.slice(0, i); cheapestCost = cost; return; }
    for (const option of slots[i].options) {
      if (cost + option.priceCents + rest[i + 1] >= cheapestCost || ++tries > 20000) return;
      trial[i] = option;
      if (compatible(kept, trial.slice(0, i + 1))) walk(i + 1, cost + option.priceCents);
    }
  };
  walk(0, 0);
  if (!cheapest) {
    return fail(tries > 20000 ? 'A busca atingiu o limite sem achar uma combinação compatível.'
      : 'Não há combinação compatível com os produtos cadastrados e as peças mantidas.');
  }

  const keptCents = kept.reduce((s, k) => s + k.priceCents, 0);

  // Fatia de cada categoria: PC e simulador dividem o orçamento (60/40, ou 50/50 em Equilíbrio).
  const boost = (slot) => BOOST[strategy]?.[slot.cats[0]] ?? BOOST[strategy]?.[slot.grp] ?? 1;
  const extraWeight = { shifter: 7, handbrake: 4, seat: 7, mount: 4 };
  const groups = type === 'ambos' ? (strategy === 'equilibrio' ? { pc: 0.5, sim: 0.5 } : { pc: 0.6, sim: 0.4 }) : { pc: 1, sim: 1 };
  if (type === 'ambos' && strategy === 'simulacao') Object.assign(groups, { pc: 0.5, sim: 0.5 });
  const sumOf = (grp) => all.filter((s) => s.grp === grp).reduce((s, slot) => s + slot.weight * boost(slot), 0);
  const byPrice = [];
  for (const slot of slots) {
    const extra = slot.options[0].none;
    const share = groups[slot.grp] * (extra ? extraWeight[slot.cats[0]] : slot.weight) * boost(slot) / sumOf(slot.grp);
    slot.weight = share;
    const options = slot.options.filter((o) => !o.none);
    if (!rate(options, share * budgetCents) && options.length > 1) byPrice.push(slot.cats.join(' ou '));
    slot.ranked = slot.options.slice().sort((a, b) => b.utility - a.utility || a.priceCents - b.priceCents);
  }

  const minimumCents = keptCents + cheapest.reduce((s, p) => s + p.priceCents, 0);
  const { picks, complete } = minimumCents <= budgetCents
    ? optimize(slots, kept, cheapest, budgetCents - keptCents)
    : { picks: cheapest, complete: true };
  const total = () => keptCents + picks.reduce((s, p) => s + p.priceCents, 0);
  const spent = (grp) => picks.reduce((s, p, i) => s + (slots[i].grp === grp ? p.priceCents : 0), 0);

  return {
    ok: true, missing, above, byPrice, complete, note: NOTES[strategy], minimumCents, totalCents: total(), reservedCents: keptCents,
    shortfallCents: Math.max(0, total() - budgetCents),
    pcCents: spent('pc'), simCents: spent('sim'),
    items: picks.filter((p) => !p.none).map(({ productId, name, category, priceCents }) => ({ productId, name, category, priceCents })),
    replaces: slots.filter((_, i) => !picks[i].none).flatMap((s) => s.cats),
    keptCount: kept.length, unpriced: kept.filter((k) => !k.priceCents).length,
    unverified: messages(violations(kept, picks).filter((r) => r.status === 'nao_verificada'))
  };
}

module.exports = { recommend };

},
"backend/services/performance.js": function (module, exports, require, process, __dirname) {
// Só usa dados cadastrados: specs.score (0 a 100) e specs como "fps_Jogo_1080p" na placa de vídeo.
const { num } = require('../utils/validate');
const score = (v) => { const n = num(v); return n > 0 && n <= 100 ? n : 0; };
function performance(cpu, gpu) {
  const a = score(cpu?.score), b = score(gpu?.score);
  const lines = [];
  if (a > 0 && b > 0) {
    lines.push(`Pontuação estimada: ${Math.round(a * 0.4 + b * 0.6)}/100 (40% processador, 60% placa de vídeo).`);
    lines.push(Math.abs(a - b) > 25
      ? `Possível gargalo: ${a < b ? 'processador' : 'placa de vídeo'} bem abaixo do outro componente.`
      : 'Processador e placa de vídeo com notas próximas.');
  } else lines.push('Sem pontuação: cadastre "score" (0 a 100) no processador e na placa de vídeo.');
  const fps = Object.entries(gpu ?? {}).filter(([k]) => k.startsWith('fps_'));
  for (const [key, value] of fps) lines.push(`FPS de referência, ${key.slice(4).replace(/_/g, ' ')}: ${value} (dado cadastrado, não é garantia).`);
  if (!fps.length) lines.push('Sem dados de FPS para a placa de vídeo escolhida.');
  return lines;
}

module.exports = { performance };

},
"backend/routes/system.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { checkConnection } = require('../database/db');
const { version } = require('../../package.json');

const router = Router();

router.get('/health', (req, res) => {
  checkConnection(); // se falhar, o tratador de erros responde 500
  res.json({ status: 'ok', database: 'ok' });
});

router.get('/version', (req, res) => res.json({ version }));

module.exports = router;

},
"backend/routes/catalog.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { db } = require('../database/db');
const c = require('../services/catalog');

const router = Router();

router.get('/categories', (req, res) =>
  res.json(db.prepare('SELECT id, name, grp FROM categories ORDER BY grp, name').all()));
router.get('/stores', (req, res) =>
  res.json(db.prepare('SELECT id, name FROM stores ORDER BY name').all()));
router.post('/stores', (req, res) => res.status(201).json(c.saveStore(req.body)));

router.get('/offers', (req, res) =>
  res.json(c.listProducts().flatMap((p) => p.offers)));
router.get('/offers/:productId', (req, res) => res.json(c.getProduct(req.params.productId).offers));
router.post('/offers', (req, res) => res.status(201).json(c.createOffer(req.body)));

router.delete('/offers/:id', (req, res) => { c.deleteOffer(req.params.id); res.status(204).end(); });
router.get('/history/:productId', (req, res) => res.json(c.priceHistory(req.params.productId)));

router.get('/products/export', (req, res) => res.json({ version: 1, products: c.listProducts() }));
router.post('/products/import', (req, res) => res.json(c.importProducts(req.body?.products)));

router.get('/products', (req, res) => res.json(c.listProducts(req.query)));
router.get('/products/:id', (req, res) => res.json(c.getProduct(req.params.id)));
router.post('/products', (req, res) => res.status(201).json(c.createProduct(req.body)));
router.put('/products/:id', (req, res) => res.json(c.updateProduct(req.params.id, req.body)));
router.delete('/products/:id', (req, res) => { c.deleteProduct(req.params.id); res.status(204).end(); });

module.exports = router;

},
"backend/routes/builder.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { getProduct, listProducts } = require('../services/catalog');
const { check } = require('../services/compatibility');
const { recommend } = require('../services/recommend');
const { performance } = require('../services/performance');
const v = require('../utils/validate');

const router = Router();

router.post('/compatibility', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const parts = {}, unknown = [];
  for (const item of items) {
    let product;
    try { product = getProduct(item?.productId); } catch (error) { if (error.status !== 404) throw error; }
    // O id pode apontar para outro item em um projeto importado: confere o nome.
    if (product && product.name === item.name) parts[product.category] = product.specs;
    else unknown.push({ rule: 'Catálogo', status: 'nao_verificada',
      message: `${String(item?.name).slice(0, 150)}: não está neste catálogo.` });
  }
  res.json([...check(parts), ...unknown]);
});

router.post('/recommend', (req, res) => {
  const b = req.body ?? {};
  if (!['pc', 'sim', 'ambos'].includes(b.type)) v.fail('type inválido.');
  if (!v.cents(b.budgetCents, 'budgetCents')) v.fail('Defina um orçamento maior que zero.');
  const items = b.items ?? [];
  if (!Array.isArray(items) || items.length > 200) v.fail('Envie "items" como lista.');
  const products = listProducts(), unknown = [];
  const current = items.map((item) => {
    const name = v.text(item?.name, 'name', 150, true);
    const category = v.text(item.category, 'category', 40);
    // Mesmo cuidado da rota de compatibilidade: id, nome e categoria precisam bater.
    const found = products.find((p) => p.id === item.productId && p.name === name && p.category === category);
    if (!found) unknown.push(`${name}: não está neste catálogo, compatibilidade não verificada.`);
    return { name, category, specs: found?.specs ?? {}, keep: item.keep !== false,
      priceCents: v.cents(item.priceCents ?? 0, 'priceCents') };
  });
  const result = recommend(products, { ...b, current });
  if (result.ok) result.unverified.push(...unknown);
  res.json(result);
});

// Marca, antes de escolher, quais produtos entrariam em conflito com o que já está montado.
router.post('/options', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const products = listProducts();
  const chosen = items.map((i) => products.find((p) => p.id === i?.productId && p.name === i.name)).filter(Boolean);
  const bad = (parts) => check(parts).filter((r) => r.status === 'incompativel').map((r) => `${r.rule}: ${r.message}`);
  const result = {};
  for (const product of products) {
    const others = Object.fromEntries(chosen.filter((p) => p.category !== product.category).map((p) => [p.category, p.specs]));
    const before = bad(others);
    const found = bad({ ...others, [product.category]: product.specs }).filter((m) => !before.includes(m));
    if (found.length) result[product.id] = found.join(' ');
  }
  res.json(result);
});

router.post('/performance', (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items.slice(0, 100) : [];
  const specs = (category) => {
    const item = items.find((i) => i?.category === category);
    if (!item) return undefined;
    try {
      const product = getProduct(item.productId);
      return product.name === item.name ? product.specs : undefined;
    } catch (error) { if (error.status !== 404) throw error; return undefined; }
  };
  res.json(performance(specs('cpu'), specs('gpu')));
});

module.exports = router;

}
};
