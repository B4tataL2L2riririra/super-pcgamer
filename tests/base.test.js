process.env.DB_PATH = ':memory:';
const { test } = require('node:test');
const assert = require('node:assert');
require('../backend/database/seed').seedBase();
const c = require('../backend/services/catalog');

test('catálogo base: não duplica, atualiza o intocado e preserva o pessoal', () => {
  const a = { id: 'a', name: 'A', category: 'cpu', price: 100, store: 'Pichau' };
  const b = { id: 'b', name: 'B', category: 'cpu', price: 100, store: 'Pichau' };
  const d = { name: 'D', category: 'cpu' };
  assert.equal(c.syncBase([a, b, d]).added, 3);
  assert.equal(c.syncBase([a, b, d]).changed, false);
  const get = (n) => c.listProducts().find((p) => p.name === n);
  c.createOffer({ productId: get('B').id, store: 'Pichau', priceCents: 1 });
  c.deleteProduct(get('D').id);
  c.syncBase([{ ...a, price: 200 }, { ...b, price: 200 }, { ...d, description: 'nova' }]);
  assert.equal(get('A').offers[0].priceCents, 20000);
  assert.equal(get('B').offers[0].priceCents, 1);
  assert.equal(get('D'), undefined);
  assert.equal(c.listProducts().length, 2);
});

test('importação aceita JSON escrito à mão', () => {
  const r = c.importProducts([{ nome: 'E', categoria: 'Placa de vídeo', preco: 'R$ 1.299,90', loja: 'KaBuM!' }]);
  assert.equal(r.imported, 1, JSON.stringify(r));
  assert.equal(c.listProducts({ q: 'E', category: 'gpu' })[0].offers[0].priceCents, 129990);
});
