// Substitui o Express: as mesmas rotas, respondidas dentro do próprio navegador.
const localServer = (() => {
  const VERSION = '0.1.0';
  const need = PCSim.require;
  const database = need('database/db');
  const c = need('services/catalog');
  const { getProduct, listProducts } = c;
  const { check } = need('services/compatibility');
  const { recommend } = need('services/recommend');
  const { performance } = need('services/performance');
  const v = need('utils/validate');
  const { db } = database;
  const ready = initSqlJs().then(database.connect);

  const builder = {
    compatibility(req, res) {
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
    },
    
    recommend(req, res) {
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
    },
    
    performance(req, res) {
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
    },
  };

  function route(method, path, params, body) {
    const ok = (data, status = 200) => ({ status, data });
    const [, first, second] = path.split('/');
    const one = path.split('/').length === 3;
    if (method === 'GET') {
      if (path === '/health') { database.checkConnection(); return ok({ status: 'ok', database: 'ok', warning: database.getWarning() || undefined }); }
      if (path === '/version') return ok({ version: VERSION });
      if (path === '/categories') return ok(db.prepare('SELECT id, name, grp FROM categories ORDER BY grp, name').all());
      if (path === '/stores') return ok(db.prepare('SELECT id, name FROM stores ORDER BY name').all());
      if (path === '/offers') return ok(c.listProducts().flatMap((p) => p.offers));
      if (path === '/products/export') return ok({ version: 1, products: c.listProducts() });
      if (path === '/products') return ok(c.listProducts(Object.fromEntries(params)));
      if (one && first === 'offers') return ok(c.getProduct(second).offers);
      if (one && first === 'products') return ok(c.getProduct(second));
    }
    if (method === 'POST') {
      if (path === '/stores') return ok(c.saveStore(body), 201);
      if (path === '/offers') return ok(c.createOffer(body), 201);
      if (path === '/products') return ok(c.createProduct(body), 201);
      if (path === '/products/import') return ok(c.importProducts(body?.products));
      if (one && first === 'builder' && Object.hasOwn(builder, second)) {
        let data;
        builder[second]({ body }, { json: (value) => { data = value; } });
        return ok(data);
      }
    }
    if (one && first === 'products') {
      if (method === 'PUT') return ok(c.updateProduct(second, body));
      if (method === 'DELETE') { c.deleteProduct(second); return ok({}, 204); }
    }
    throw new v.HttpError(404, 'Rota não encontrada.');
  }

  async function request(url, { method = 'GET', body } = {}) {
    await ready;
    // Daqui até o fim não há "await": ler, alterar e gravar acontecem de uma vez.
    const fail = (status, message) => Object.assign(new Error(message), { status });
    if (body !== undefined && new TextEncoder().encode(body).length > 1024 * 1024) {
      throw fail(413, 'Arquivo grande demais (máximo 1 MB).');
    }
    let input;
    try { input = body === undefined ? undefined : JSON.parse(body); }
    catch { throw fail(400, 'Requisição inválida.'); }
    const { pathname, searchParams } = new URL(url, 'http://local');
    const writes = method !== 'GET' && !pathname.startsWith('/builder/');
    try {
      database.sync();
      let result;
      try { result = route(method, pathname, searchParams, input); }
      finally { if (writes) database.persist(); }
      return { status: result.status, data: JSON.parse(JSON.stringify(result.data)) };
    } catch (error) {
      if (error.expose) throw error;
      console.error(error);
      throw fail(500, 'Erro interno ao acessar o banco local.');
    }
  }

  return { request, version: VERSION };
})();
