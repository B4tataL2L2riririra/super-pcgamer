PCSim.define('database/db', (module, exports, require) => {
// Mesmo SQLite e mesmo schema de antes, agora no navegador (sql.js).
// O banco inteiro é guardado no localStorage, em base64.
const KEY = 'pcsim_catalog_db';
const schema = require('./schema');
let SQL, raw, saved = null, persistent = true, warning = '';

function query(sql, params) {
  const statement = raw.prepare(sql);
  try {
    statement.bind(params);
    const rows = [];
    while (statement.step()) rows.push(statement.getAsObject());
    return rows;
  } finally { statement.free(); }
}

// Mesma interface do node:sqlite usada pelos serviços.
const db = {
  exec: (sql) => { raw.exec(sql); },
  prepare: (sql) => ({
    all: (...params) => query(sql, params),
    get: (...params) => query(sql, params)[0],
    run: (...params) => {
      query(sql, params);
      return { lastInsertRowid: query('SELECT last_insert_rowid() AS id', [])[0].id };
    }
  })
};

function open(bytes) {
  raw?.close();
  raw = new SQL.Database(bytes);
  raw.exec('PRAGMA foreign_keys = ON');
  raw.exec(schema);
}

const encode = (bytes) => {
  let text = '';
  for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(text);
};
const decode = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

function persist() {
  if (!persistent) return;
  const bytes = raw.export();
  raw.exec('PRAGMA foreign_keys = ON'); // export() reabre o banco e desliga a opção
  const text = encode(bytes);
  try { localStorage.setItem(KEY, text); }
  catch {
    if (saved) open(decode(saved)); // desfaz o que não coube
    const { HttpError } = require('../utils/validate');
    throw new HttpError(507, 'Não foi possível salvar: o armazenamento do navegador está cheio ou bloqueado.');
  }
  saved = text;
}

function create() {
  saved = null;
  open();
  require('./seed').seedBase();
  require('../services/catalog').importProducts(require('../data/products').products);
  try { persist(); }
  catch { persistent = false; warning = 'Sem armazenamento local: o catálogo será perdido ao fechar a página.'; }
}

// Chamado antes de cada pedido: relê o banco se outra aba o alterou.
function sync() {
  if (raw && !persistent) return;
  let stored = null;
  try { stored = localStorage.getItem(KEY); }
  catch { persistent = false; warning = 'Sem armazenamento local: os dados serão perdidos ao fechar a página.'; }
  if (raw && stored !== null && stored === saved) return;
  if (stored === null) return create();
  try {
    open(decode(stored));
    saved = stored;
    require('./seed').seedBase();
  } catch {
    // Banco ilegível: guarda uma cópia antes de recriar. Sem a cópia, nada é sobrescrito.
    try { localStorage.setItem(KEY + '_recovery', stored); warning = 'O catálogo salvo estava ilegível. Uma cópia foi guardada e o catálogo inicial foi recriado.'; }
    catch { persistent = false; warning = 'O catálogo salvo está ilegível e foi preservado. Esta sessão usa um catálogo temporário.'; }
    create();
  }
}

module.exports = {
  db, persist, sync,
  connect: (library) => { SQL = library; sync(); },
  checkConnection: () => db.prepare('SELECT 1 AS ok').get().ok === 1,
  getWarning: () => warning
};
});
