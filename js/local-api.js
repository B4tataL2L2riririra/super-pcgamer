// O "backend" dentro do navegador: SQLite (sql.js) guardado no localStorage e
// fetch('/api/...') atendido pelas mesmas rotas de backend/.
(() => {
  const DB_KEY = 'catalog_db', REV_KEY = 'catalog_rev', BROKEN_KEY = 'catalog_db_recovery';
  let SQL, raw, revision, router;

  const toText = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const toBytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

  // Mesma interface do node:sqlite usada pelo projeto.
  class DatabaseSync {
    exec(sql) { raw.exec(sql); }
    prepare(sql) {
      const query = (params, limit) => {
        const statement = raw.prepare(sql);
        const rows = [];
        try {
          statement.bind(params);
          while (rows.length < limit && statement.step()) rows.push(statement.getAsObject());
        } finally { statement.free(); }
        return rows;
      };
      return {
        all: (...params) => query(params, Infinity),
        get: (...params) => query(params, 1)[0],
        run: (...params) => {
          query(params, 1);
          return { lastInsertRowid: raw.exec('SELECT last_insert_rowid()')[0].values[0][0] };
        }
      };
    }
  }

  const cache = {};
  function load(file) {
    if (cache[file]) return cache[file].exports;
    const module = { exports: {} };
    cache[file] = module;
    const require = (name) => {
      if (name === 'node:sqlite') return { DatabaseSync };
      if (name === 'node:fs') return { readFileSync: () => window.PCSR_SCHEMA, mkdirSync() {} };
      if (name === 'node:path') return { join: (...p) => p.join('/'), dirname: (p) => p };
      const parts = file.split('/').slice(0, -1);
      for (const piece of name.split('/')) {
        if (piece === '..') parts.pop(); else if (piece !== '.') parts.push(piece);
      }
      const target = parts.join('/');
      if (window.PCSR_DATA[target]) return window.PCSR_DATA[target];
      return load(target.endsWith('.js') ? target : target + '.js');
    };
    require.main = null;
    window.PCSR_MODULES[file](module, module.exports, require, { env: { DB_PATH: ':memory:' } }, '');
    return module.exports;
  }

  function openDatabase() {
    revision = localStorage.getItem(REV_KEY);
    const saved = localStorage.getItem(DB_KEY);
    raw?.close();
    raw = undefined;
    if (saved) {
      try {
        raw = new SQL.Database(toBytes(saved));
        raw.exec('SELECT count(*) FROM sqlite_master');
      } catch {
        // Banco ilegível: guarda uma cópia antes de começar outro. Se não couber, para aqui.
        localStorage.setItem(BROKEN_KEY, saved);
        localStorage.removeItem(DB_KEY);
        raw = undefined;
      }
    }
    const isNew = !raw;
    raw ??= new SQL.Database();
    raw.exec('PRAGMA foreign_keys = ON');
    raw.exec(window.PCSR_SCHEMA);
    return isNew;
  }

  function save() {
    const bytes = raw.export();
    raw.exec('PRAGMA foreign_keys = ON'); // export() reabre o banco
    localStorage.setItem(DB_KEY, toText(bytes));
    revision = String(Date.now()) + Math.random();
    localStorage.setItem(REV_KEY, revision);
  }

  // Lê a base publicada. Sem rede ou aberto do disco (file://), usa a cópia embutida no build.
  async function published(name) {
    try {
      if (location.protocol.startsWith('http')) {
        const response = await fetch(`data/${name}`,
          { cache: 'no-cache', signal: AbortSignal.timeout(5000) });
        if (response.ok) {
          return await response.json();
        }
        console.warn(name + ' indisponível; usando a cópia embutida.');
      }
    } catch (error) { console.warn(name, error.message); }
    return window.PCSR_DATA['data/' + name];
  }
  window.publishedData = published;

  async function baseCatalog() {
    const catalog = await published('catalogo.json');
    return Array.isArray(catalog?.products) ? catalog.products
      : window.PCSR_DATA['data/catalogo.json'].products;
  }

  async function start() {
    SQL = await initSqlJs();
    const base = await baseCatalog();
    const isNew = openDatabase();
    load('backend/database/seed.js').seedBase();
    const synced = load('backend/services/catalog.js').syncBase(base);
    if (synced.errors.length) console.warn('Itens ignorados no catálogo base:', synced.errors);
    if (isNew || synced.changed) {
      try {
        save();
        for (const [id, from, to] of synced.renamed) window.renameProduct?.(id, from, to);
      } catch {
        openDatabase(); // sem espaço: segue com o que já estava salvo
        load('backend/database/seed.js').seedBase();
      }
    }
    const { allRoutes } = load('backend/router.js');
    router = allRoutes(...['system', 'catalog', 'builder'].map((name) => load(`backend/routes/${name}.js`)));
  }
  const ready = start();

  function handle(url, options = {}) {
    // Outra aba gravou o catálogo: recarrega antes de ler ou escrever.
    if (localStorage.getItem(REV_KEY) !== revision) openDatabase();
    let { status, body, method, path } = load('backend/router.js').dispatch(router, url, options);
    if (method !== 'GET' && !path.startsWith('/builder') && status < 500) {
      try { save(); } catch {
        openDatabase(); // desfaz na memória o que não coube no navegador
        status = 507;
        body = JSON.stringify({ error: 'O navegador não tem espaço para salvar o catálogo. Nada foi gravado.' });
      }
    }
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } });
  }

  const nativeFetch = window.fetch.bind(window);
  window.fetch = async (input, options) => {
    if (typeof input !== 'string' || !input.startsWith('/api/')) return nativeFetch(input, options);
    await ready;
    return handle(input, options);
  };

  // Links para a API (exportar catálogo) viram download gerado aqui.
  document.addEventListener('click', async (event) => {
    const link = event.target.closest?.('a[href^="/api/"]');
    if (!link) return;
    event.preventDefault();
    const response = await window.fetch(link.getAttribute('href'));
    const file = document.createElement('a');
    file.href = URL.createObjectURL(await response.blob());
    file.download = link.download;
    file.click();
    setTimeout(() => URL.revokeObjectURL(file.href), 1000);
  });
})();
