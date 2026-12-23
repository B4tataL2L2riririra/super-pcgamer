// ARQUIVO GERADO por scripts/build-static.js. Não edite.
window.PCSR_SCHEMA = "CREATE TABLE IF NOT EXISTS categories (\n  id TEXT PRIMARY KEY, name TEXT NOT NULL, grp TEXT NOT NULL CHECK (grp IN ('pc','sim')));\nCREATE TABLE IF NOT EXISTS stores (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE);\nCREATE TABLE IF NOT EXISTS products (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '',\n  model TEXT NOT NULL DEFAULT '', category_id TEXT NOT NULL REFERENCES categories(id),\n  description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',\n  type TEXT NOT NULL CHECK (type IN ('real','referencia','personalizado')),\n  dedupe_key TEXT NOT NULL UNIQUE, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS product_specs (\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (product_id, key));\nCREATE TABLE IF NOT EXISTS offers (\n  id INTEGER PRIMARY KEY,\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  store_id INTEGER NOT NULL REFERENCES stores(id),\n  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),\n  freight_cents INTEGER CHECK (freight_cents >= 0),\n  url TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,\n  UNIQUE (product_id, store_id));\nCREATE TABLE IF NOT EXISTS price_history (\n  id INTEGER PRIMARY KEY,\n  offer_id INTEGER NOT NULL REFERENCES offers(id) ON DELETE CASCADE,\n  price_cents INTEGER NOT NULL, freight_cents INTEGER, recorded_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS compatibility_rules (\n  id TEXT PRIMARY KEY, description TEXT NOT NULL, definition TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS update_logs (\n  id INTEGER PRIMARY KEY, action TEXT NOT NULL, detail TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);\nPRAGMA user_version = 1;\n";
window.PCSR_DATA = {"data/categories.json":[{"id":"cpu","name":"Processador","grp":"pc"},{"id":"motherboard","name":"Placa-mãe","grp":"pc"},{"id":"gpu","name":"Placa de vídeo","grp":"pc"},{"id":"ram","name":"Memória RAM","grp":"pc"},{"id":"ssd","name":"SSD","grp":"pc"},{"id":"storage","name":"Armazenamento adicional","grp":"pc"},{"id":"psu","name":"Fonte","grp":"pc"},{"id":"case","name":"Gabinete","grp":"pc"},{"id":"cooler","name":"Cooler","grp":"pc"},{"id":"fan","name":"Ventoinhas","grp":"pc"},{"id":"monitor","name":"Monitor","grp":"pc"},{"id":"keyboard","name":"Teclado","grp":"pc"},{"id":"mouse","name":"Mouse","grp":"pc"},{"id":"headset","name":"Headset","grp":"pc"},{"id":"peripheral","name":"Outros periféricos","grp":"pc"},{"id":"wheel","name":"Volante","grp":"sim"},{"id":"base-dd","name":"Base Direct Drive","grp":"sim"},{"id":"base-belt-gear","name":"Base por correia ou engrenagem","grp":"sim"},{"id":"pedals","name":"Pedais","grp":"sim"},{"id":"pedals-loadcell","name":"Pedais com Load Cell","grp":"sim"},{"id":"shifter","name":"Câmbio","grp":"sim"},{"id":"handbrake","name":"Freio de mão","grp":"sim"},{"id":"cockpit","name":"Cockpit","grp":"sim"},{"id":"seat","name":"Banco","grp":"sim"},{"id":"mount","name":"Suportes","grp":"sim"},{"id":"ultrawide","name":"Ultrawide","grp":"sim"},{"id":"triple","name":"Triple Screen","grp":"sim"},{"id":"vr","name":"VR","grp":"sim"},{"id":"motion","name":"Sistema de movimento","grp":"sim"},{"id":"sim-accessory","name":"Acessórios","grp":"sim"}],"data/products.json":{"products":[{"name":"Processador de referência AM5","category":"cpu","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"socket":"AM5","tdp_w":65}},{"name":"Placa-mãe de referência B650","category":"motherboard","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"socket":"AM5","memory_type":"DDR5","form_factor":"mATX","m2_slots":2,"sata_ports":4}},{"name":"Memória de referência 32 GB","category":"ram","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"memory_type":"DDR5","capacity_gb":32}},{"name":"Base DD de referência 8 Nm","category":"base-dd","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"torque_nm":8,"quick_release":"A","level":"Intermediário"}},{"name":"Placa de vídeo de referência 300 mm","category":"gpu","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"length_mm":300,"recommended_psu_w":650,"pcie_8pin":2,"pcie_16pin":0}},{"name":"Fonte de referência 550 W","category":"psu","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"watts":550,"pcie_8pin":2,"pcie_16pin":0}},{"name":"Fonte de referência 750 W","category":"psu","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"watts":750,"pcie_8pin":4,"pcie_16pin":0}},{"name":"Gabinete de referência mATX","category":"case","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"form_factors":"mATX,ITX","max_gpu_mm":330,"max_cooler_mm":160}},{"name":"Cooler de referência a ar","category":"cooler","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"sockets":"AM4,AM5","height_mm":155}},{"name":"SSD de referência M.2 1 TB","category":"ssd","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"interface":"M.2","capacity_gb":1000}},{"name":"Volante de referência encaixe A","category":"wheel","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"quick_release":"A"}},{"name":"Pedais de referência com Load Cell","category":"pedals-loadcell","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"level":"Intermediário"}},{"name":"Cockpit de referência até 12 Nm","category":"cockpit","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{"max_torque_nm":12}},{"name":"Câmbio de referência","category":"shifter","type":"referencia","description":"Exemplo de referência, não é uma oferta.","specs":{}}]},"package.json":{"version":"0.2.0"}};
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
  const { importProducts } = require('../services/catalog');
  console.log(importProducts(require('../../data/products.json').products));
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

function product(input) {
  if (!isObject(input)) fail('Produto inválido.');
  const image = text(input.image, 'image', 500);
  if (image && !/^(https?:\/\/|assets\/)/i.test(image)) fail('image: use http(s) ou assets/.');
  const specs = input.specs ?? {};
  if (!isObject(specs) || Object.keys(specs).length > 50) fail('specs: objeto com até 50 itens.');
  for (const [k, v] of Object.entries(specs)) {
    if (k.length > 60 || !['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200) {
      fail(`specs.${k.slice(0, 60)}: valor inválido.`);
    }
  }
  if (!['real', 'referencia', 'personalizado'].includes(input.type)) {
    fail('type: use real, referencia ou personalizado.');
  }
  return {
    name: text(input.name, 'name', 150, true),
    brand: text(input.brand, 'brand', 80),
    model: text(input.model, 'model', 100),
    category: text(input.category, 'category', 40, true),
    description: text(input.description, 'description', 1000),
    image, specs, type: input.type
  };
}

module.exports = { HttpError, fail, isObject, text, url, cents, product };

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
    const term = String(q).toLocaleLowerCase('pt-BR');
    products = products.filter((p) => p.name.toLocaleLowerCase('pt-BR').includes(term));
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
  importProducts, saveStore, createOffer, offersOf };

},
"backend/services/compatibility.js": function (module, exports, require, process, __dirname) {
// Regras explícitas. Sem dado suficiente, o resultado é "nao_verificada".
const has = (...v) => v.every((x) => x !== undefined && x !== '');
const list = (v) => String(v).toUpperCase().split(',').map((x) => x.trim());
const same = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

// parts: { categoria: specs }
function check(parts) {
  const results = [];
  const add = (rule, ok, good, bad, missing) => results.push({
    rule, status: ok === null ? 'nao_verificada' : ok ? 'compativel' : 'incompativel',
    message: ok === null ? `Faltam dados: ${missing}.` : ok ? good : bad
  });
  const { cpu, motherboard: mb, ram, gpu, psu, case: box, cooler } = parts;

  if (cpu && mb) add('Socket', has(cpu.socket, mb.socket) ? same(cpu.socket, mb.socket) : null,
    `Processador e placa-mãe usam ${mb.socket}.`, `Processador ${cpu.socket}, placa-mãe ${mb.socket}.`, 'socket');
  if (ram && mb) add('Memória', has(ram.memory_type, mb.memory_type) ? same(ram.memory_type, mb.memory_type) : null,
    `Memória e placa-mãe são ${mb.memory_type}.`, `Memória ${ram.memory_type}, placa-mãe ${mb.memory_type}.`, 'memory_type');
  if (mb && box) add('Formato', has(mb.form_factor, box.form_factors) ? list(box.form_factors).includes(String(mb.form_factor).toUpperCase()) : null,
    `O gabinete aceita ${mb.form_factor}.`, `O gabinete não aceita ${mb.form_factor}.`, 'form_factor e form_factors');
  if (gpu && box) add('Tamanho da placa de vídeo', has(gpu.length_mm, box.max_gpu_mm) ? Number(gpu.length_mm) <= Number(box.max_gpu_mm) : null,
    'A placa de vídeo cabe no gabinete.', `Placa de ${gpu.length_mm} mm, limite de ${box.max_gpu_mm} mm.`, 'length_mm e max_gpu_mm');
  if (gpu && psu) {
    add('Potência da fonte', has(psu.watts, gpu.recommended_psu_w) ? Number(psu.watts) >= Number(gpu.recommended_psu_w) : null,
      'A fonte atende a potência recomendada para a placa de vídeo.',
      `Fonte de ${psu.watts} W, recomendado ${gpu.recommended_psu_w} W.`, 'watts e recommended_psu_w');
    const keys = ['pcie_8pin', 'pcie_16pin'];
    const known = keys.every((k) => has(gpu[k], psu[k]));
    add('Conectores da fonte', known ? keys.every((k) => Number(psu[k]) >= Number(gpu[k])) : null,
      'A fonte tem os conectores que a placa de vídeo pede.',
      'A fonte não tem conectores suficientes para a placa de vídeo.', 'pcie_8pin e pcie_16pin');
  }
  if (cpu && cooler) add('Cooler e processador', has(cpu.socket, cooler.sockets) ? list(cooler.sockets).includes(String(cpu.socket).toUpperCase()) : null,
    `O cooler suporta ${cpu.socket}.`, `O cooler não lista o socket ${cpu.socket}.`, 'sockets');
  if (cooler && box) add('Altura do cooler', has(cooler.height_mm, box.max_cooler_mm) ? Number(cooler.height_mm) <= Number(box.max_cooler_mm) : null,
    'O cooler cabe no gabinete.', `Cooler de ${cooler.height_mm} mm, limite de ${box.max_cooler_mm} mm.`, 'height_mm e max_cooler_mm (radiadores não são verificados)');

  const drives = [parts.ssd, parts.storage].filter(Boolean);
  if (mb && drives.length) {
    const count = (kind) => drives.filter((d) => same(d.interface ?? '', kind)).length;
    const known = drives.every((d) => ['M.2', 'SATA'].includes(String(d.interface).toUpperCase())) &&
      (!count('M.2') || has(mb.m2_slots)) && (!count('SATA') || has(mb.sata_ports));
    add('Armazenamento', known ? count('M.2') <= Number(mb.m2_slots ?? 0) && count('SATA') <= Number(mb.sata_ports ?? 0) : null,
      'A placa-mãe tem encaixes para o armazenamento.', 'Faltam encaixes na placa-mãe.', 'interface, m2_slots e sata_ports');
  }
  const bases = [parts['base-dd'], parts['base-belt-gear']].filter(Boolean);
  if (bases.length > 1) add('Base do volante', false, '', 'Há duas bases selecionadas; escolha só uma.');
  if (parts.pedals && parts['pedals-loadcell']) add('Pedais', false, '', 'Há dois conjuntos de pedais selecionados; escolha só um.');
  const base = bases.length === 1 ? bases[0] : null, { wheel, cockpit } = parts;
  if (base && wheel) add('Encaixe do volante', has(base.quick_release, wheel.quick_release) ? same(base.quick_release, wheel.quick_release) : null,
    'Volante e base usam o mesmo encaixe.', 'Volante e base usam encaixes diferentes.', 'quick_release');
  if (base && cockpit) add('Torque no cockpit', has(base.torque_nm, cockpit.max_torque_nm) ? Number(base.torque_nm) <= Number(cockpit.max_torque_nm) : null,
    'O cockpit suporta o torque da base.', `Base de ${base.torque_nm} Nm, cockpit suporta ${cockpit.max_torque_nm} Nm.`, 'torque_nm e max_torque_nm');
  return results;
}

module.exports = { check };

},
"backend/services/recommend.js": function (module, exports, require, process, __dirname) {
// Recomendação: parte da montagem compatível mais barata e aplica a melhor troca por real gasto.
const { check } = require('./compatibility');

const PC = [['cpu', 9], ['gpu', 10], ['motherboard', 4], ['ram', 5], ['ssd', 4], ['psu', 3], ['case', 2], ['monitor', 5]];
const SIM = [['base-dd,base-belt-gear', 9], ['wheel', 6], ['pedals,pedals-loadcell', 8], ['cockpit', 6]];
// Importância relativa (não são percentuais do orçamento).
const BOOST = {
  desempenho: { gpu: 2, cpu: 1.7 },
  simulacao: { sim: 2, monitor: 1.5 }
};
const NOTES = {
  auto: 'Automático: cada troca é escolhida pelo maior ganho ponderado por real gasto.',
  desempenho: 'Desempenho: processador e placa de vídeo pesam mais.',
  equilibrio: 'Equilíbrio: favorece o lado (PC ou simulador) que recebeu menos dinheiro.',
  simulacao: 'Simulação: equipamentos do simulador e monitor pesam mais.'
};

function slotsFor(type, cockpit) {
  const slots = [];
  const add = (grp, list) => list.forEach(([cats, weight]) => slots.push({ grp, cats: cats.split(','), weight }));
  if (type !== 'sim') add('pc', PC);
  if (type !== 'pc') add('sim', SIM.filter(([c]) => c !== 'cockpit' || cockpit !== 'personalizado'));
  if (type === 'sim') add('sim', [['ultrawide,triple,vr', 5]]);
  return slots;
}

// Mesmas regras do configurador. Itens repetidos na categoria também são conferidos.
function violations(kept, picks) {
  const list = [...kept, ...picks.filter(Boolean)];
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
const isSim = (category) => SIM.some(([cats]) => cats.split(',').includes(category)) ||
  ['ultrawide', 'triple', 'vr', 'shifter', 'handbrake', 'seat', 'mount', 'motion', 'sim-accessory'].includes(category);
const priced = (products, cats) => products
  .filter((p) => cats.includes(p.category) && p.offers.length && p.type !== 'referencia')
  .map((p) => ({ productId: p.id, name: p.name, category: p.category, specs: p.specs, priceCents: p.offers[0].priceCents }))
  .sort((a, b) => a.priceCents - b.priceCents);

// current: peças do projeto. Só as com keep === false podem ser substituídas.
function recommend(products, { type, cockpit, strategy = 'auto', budgetCents, current = [] }) {
  const all = slotsFor(type, cockpit);
  const kept = current.filter((c) => c.keep !== false);
  // Peça desmarcada que não terá substituta continua no projeto, então também vale como mantida.
  for (;;) {
    const open = all.filter((slot) => !kept.some((k) => slot.cats.includes(k.category)) && priced(products, slot.cats).length);
    const stay = current.filter((c) => !kept.includes(c) && !open.some((slot) => slot.cats.includes(c.category)));
    if (!stay.length) break;
    kept.push(...stay);
  }

  const missing = [], blocked = [], slots = [];
  const fail = (message) => ({ ok: false, missing, message });
  const conflicts = incompatible(violations(kept, []));
  if (conflicts.length) {
    return fail(`As peças mantidas já são incompatíveis entre si. ${messages(conflicts).join(' ')} Desmarque uma delas.`);
  }
  for (const slot of all) {
    if (kept.some((k) => slot.cats.includes(k.category))) continue;
    const options = priced(products, slot.cats);
    if (!options.length) { missing.push(slot.cats.join(' ou ')); continue; }
    // Qualidade: nota cadastrada (specs.score, 0 a 100); sem ela, a posição no preço.
    options.forEach((o, i) => {
      const score = Number(o.specs.score);
      o.quality = score > 0 ? Math.min(score, 100) / 100 : (i + 1) / options.length;
    });
    const fitting = options.filter((o) => compatible(kept, [o]));
    if (!fitting.length) blocked.push(slot.cats.join(' ou '));
    slots.push({ ...slot, options: fitting });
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

  const picks = cheapest;
  const keptCents = kept.reduce((s, k) => s + k.priceCents, 0);
  const total = () => keptCents + picks.reduce((s, p) => s + p.priceCents, 0);
  const spent = (grp) => picks.reduce((s, p, i) => s + (slots[i].grp === grp ? p.priceCents : 0), 0);
  const keptIn = (grp) => kept.reduce((s, k) => s + (isSim(k.category) === (grp === 'sim') ? k.priceCents : 0), 0);
  const invested = (grp) => spent(grp) + keptIn(grp);
  const minimumCents = total();

  for (;;) {
    let best = null;
    slots.forEach((slot, i) => {
      let weight = slot.weight * (BOOST[strategy]?.[slot.cats[0]] ?? BOOST[strategy]?.[slot.grp] ?? 1);
      if (strategy === 'equilibrio' && invested(slot.grp) <= invested(slot.grp === 'pc' ? 'sim' : 'pc')) weight *= 2;
      for (const option of slot.options) {
        const gain = (option.quality - picks[i].quality) * weight;
        const extra = option.priceCents - picks[i].priceCents;
        if (gain <= 0 || total() + extra > budgetCents) continue;
        const next = picks.slice();
        next[i] = option;
        const ratio = gain / Math.max(extra, 1);
        if ((!best || ratio > best.ratio) && compatible(kept, next)) best = { i, option, ratio };
      }
    });
    if (!best) break;
    picks[best.i] = best.option;
  }

  return {
    ok: true, missing, note: NOTES[strategy], minimumCents, totalCents: total(), reservedCents: keptCents,
    shortfallCents: Math.max(0, total() - budgetCents),
    pcCents: spent('pc'), simCents: spent('sim'),
    items: picks.map(({ productId, name, category, priceCents }) => ({ productId, name, category, priceCents })),
    replaces: slots.flatMap((s) => s.cats),
    keptCount: kept.length, unpriced: kept.filter((k) => !k.priceCents).length,
    unverified: messages(violations(kept, picks).filter((r) => r.status === 'nao_verificada'))
  };
}

module.exports = { recommend };

},
"backend/services/performance.js": function (module, exports, require, process, __dirname) {
// Só usa dados cadastrados: specs.score (0 a 100) e specs como "fps_Jogo_1080p" na placa de vídeo.
function performance(cpu, gpu) {
  const a = Number(cpu?.score), b = Number(gpu?.score);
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
const express = require('express');
const { checkConnection } = require('../database/db');
const { version } = require('../../package.json');

const router = express.Router();

router.get('/health', (req, res) => {
  checkConnection(); // se falhar, o tratador de erros responde 500
  res.json({ status: 'ok', database: 'ok' });
});

router.get('/version', (req, res) => res.json({ version }));

module.exports = router;

},
"backend/routes/catalog.js": function (module, exports, require, process, __dirname) {
const express = require('express');
const { db } = require('../database/db');
const c = require('../services/catalog');

const router = express.Router();

router.get('/categories', (req, res) =>
  res.json(db.prepare('SELECT id, name, grp FROM categories ORDER BY grp, name').all()));
router.get('/stores', (req, res) =>
  res.json(db.prepare('SELECT id, name FROM stores ORDER BY name').all()));
router.post('/stores', (req, res) => res.status(201).json(c.saveStore(req.body)));

router.get('/offers', (req, res) =>
  res.json(c.listProducts().flatMap((p) => p.offers)));
router.get('/offers/:productId', (req, res) => res.json(c.getProduct(req.params.productId).offers));
router.post('/offers', (req, res) => res.status(201).json(c.createOffer(req.body)));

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
const express = require('express');
const { getProduct, listProducts } = require('../services/catalog');
const { check } = require('../services/compatibility');
const { recommend } = require('../services/recommend');
const { performance } = require('../services/performance');
const v = require('../utils/validate');

const router = express.Router();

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
