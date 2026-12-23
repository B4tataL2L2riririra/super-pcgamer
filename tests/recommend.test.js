const { test } = require('node:test');
const assert = require('node:assert');
const { recommend } = require('./helper').require('services/recommend');

const p = (id, category, priceCents, specs = {}) =>
  ({ id, name: 'p' + id, category, type: 'real', specs, offers: [{ priceCents }] });

test('recomendação respeita orçamento e compatibilidade', () => {
  const catalog = [p(1, 'cpu', 100, { socket: 'AM5' }), p(2, 'motherboard', 50, { socket: 'AM4' }),
    p(3, 'motherboard', 80, { socket: 'AM5' }), p(4, 'gpu', 100), p(5, 'gpu', 300)];
  const r = recommend(catalog, { type: 'pc', budgetCents: 500 });
  assert.deepStrictEqual(r.items.map((i) => i.productId), [1, 5, 3]);
  assert.ok(r.missing.includes('ram'));
  assert.strictEqual(recommend(catalog, { type: 'pc', budgetCents: 100 }).shortfallCents, 180);
});

test('orçamento: não para na primeira combinação compatível, busca a mais barata', () => {
  const catalog = [p(1, 'cpu', 100, { socket: 'AM4' }), p(2, 'cpu', 150, { socket: 'AM5' }),
    p(3, 'motherboard', 500, { socket: 'AM4' }), p(4, 'motherboard', 80, { socket: 'AM5' })];
  const r = recommend(catalog, { type: 'pc', budgetCents: 300 });
  assert.deepStrictEqual([r.totalCents, r.shortfallCents], [230, 0]);
});
