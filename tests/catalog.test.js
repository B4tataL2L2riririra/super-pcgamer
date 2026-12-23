const { test } = require('node:test');
const assert = require('node:assert');

const app = require('./helper').app;

test('catálogo: CRUD, ofertas, importação e exportação', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  t.after(() => server.close());
  const call = async (method, path, body) => {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
      method, headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : body && JSON.stringify(body)
    });
    return { status: res.status, body: res.status === 204 ? null : await res.json() };
  };
  // O site abre com os itens de referência; este teste começa com o catálogo vazio.
  for (const p of (await call('GET', '/products')).body) await call('DELETE', `/products/${p.id}`);
  const item = { name: 'Item de teste', category: 'cpu', type: 'personalizado', specs: { socket: 'AM5', tdp_w: 65 } };

  const created = await call('POST', '/products', item);
  assert.strictEqual(created.status, 201);
  assert.strictEqual(created.body.specs.tdp_w, 65);
  const id = created.body.id;
  assert.strictEqual((await call('POST', '/products', item)).status, 409);
  assert.strictEqual((await call('POST', '/products', { ...item, category: 'x' })).status, 400);
  assert.strictEqual((await call('POST', '/products', '{quebrado')).status, 400);
  assert.strictEqual((await call('PUT', `/products/${id}`, { ...item, brand: 'Teste' })).body.brand, 'Teste');

  const offer = { productId: id, store: 'Pichau', priceCents: 1000, url: 'javascript:alert(1)' };
  assert.strictEqual((await call('POST', '/offers', offer)).status, 400);
  assert.strictEqual((await call('POST', '/offers', { ...offer, url: '' })).status, 201);
  assert.strictEqual((await call('GET', '/products?q=TESTE&category=cpu&sort=price_asc')).body.length, 1);

  const exported = (await call('GET', '/products/export')).body;
  assert.strictEqual((await call('DELETE', `/products/${id}`)).status, 204);
  assert.strictEqual((await call('GET', `/products/${id}`)).status, 404);
  const report = (await call('POST', '/products/import', { products: [...exported.products, exported.products[0], {}] })).body;
  assert.deepStrictEqual([report.imported, report.duplicates.length, report.errors.length], [1, 1, 1]);
  assert.strictEqual((await call('GET', '/products')).body[0].offers[0].priceCents, 1000);
});
