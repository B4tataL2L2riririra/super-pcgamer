const { test } = require('node:test');
const assert = require('node:assert');
const { request, data } = require('./helper');

const get = async (path) => (await request(path)).data;
const send = (method, path, body) => request(path, { method, body: body && JSON.stringify(body) });

test('banco local: persiste, mantém chaves estrangeiras e recupera dado ilegível', async () => {
  assert.strictEqual((await get('/products')).length, 14);
  const item = { name: 'X', category: 'cpu', type: 'personalizado', offers: [{ store: 'Pichau', priceCents: 10 }] };
  await send('POST', '/products/import', { products: [item] });
  const saved = data.get('pcsim_catalog_db');
  const { id } = (await get('/products')).find((p) => p.name === 'X');
  await send('DELETE', '/products/' + id);
  assert.deepStrictEqual(await get('/offers'), [], 'oferta apagada em cascata depois de gravar');
  data.set('pcsim_catalog_db', saved); // simula gravação feita por outra aba
  assert.strictEqual((await get('/offers')).length, 1);
  data.set('pcsim_catalog_db', 'lixo!');
  assert.strictEqual((await get('/products')).length, 14);
  assert.strictEqual(data.get('pcsim_catalog_db_recovery'), 'lixo!');
});

test('banco local: armazenamento cheio não finge que salvou', async () => {
  const set = localStorage.setItem;
  localStorage.setItem = () => { throw new Error('cota'); };
  await assert.rejects(send('POST', '/stores', { name: 'Nova' }), /salvar/);
  localStorage.setItem = set;
  assert.ok(!(await get('/stores')).some((s) => s.name === 'Nova'));
});
