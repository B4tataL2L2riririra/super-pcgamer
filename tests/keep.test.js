const { test } = require('node:test');
const assert = require('node:assert');

process.env.DB_PATH = ':memory:';
const app = require('../backend/server');

test('C3: recomendação respeita peças mantidas e orçamento', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  t.after(() => server.close());
  const post = async (path, body) => (await fetch(`http://127.0.0.1:${server.address().port}/api${path}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json();
  const offer = (name, category, priceCents, specs) =>
    ({ name, category, type: 'personalizado', specs, offers: [{ store: 'Pichau', priceCents }] });
  await post('/products/import', { products: [
    offer('CPU AM5', 'cpu', 100, { socket: 'AM5' }), offer('CPU AM4', 'cpu', 300, { socket: 'AM4' }),
    offer('Placa AM4', 'motherboard', 500, { socket: 'AM4' }), offer('Placa AM5', 'motherboard', 80, { socket: 'AM5' }),
    offer('Cooler AM4', 'cooler', 50, { sockets: 'AM4' }), offer('Cooler AM9', 'cooler', 50, { sockets: 'AM9' })] });
  const all = await (await fetch(`http://127.0.0.1:${server.address().port}/api/products`)).json();
  const item = (name, extra) => {
    const p = all.find((x) => x.name === name);
    return { productId: p.id, name, category: p.category, priceCents: p.offers[0].priceCents, ...extra };
  };
  const ask = (items, budgetCents = 100000) => post('/builder/recommend', { type: 'pc', budgetCents, items });
  const names = (r) => r.items.map((i) => i.name);

  await t.test('cooler mantido (fora das categorias sugeridas)', async () => {
    assert.deepStrictEqual(names(await ask([item('Cooler AM4')])).sort(), ['CPU AM4', 'Placa AM4']);
  });
  await t.test('placa-mãe mantida não é substituída', async () => {
    const r = await ask([item('Placa AM4')]);
    assert.deepStrictEqual(names(r), ['CPU AM4']);
    assert.ok(!r.replaces.includes('motherboard'));
    assert.strictEqual(r.totalCents, 800);
  });
  await t.test('desmarcada pode ser substituída', async () => {
    const r = await ask([item('Placa AM4', { keep: false })], 200);
    assert.deepStrictEqual(names(r), ['CPU AM5', 'Placa AM5']);
  });
  await t.test('sem combinação compatível', async () => {
    const r = await ask([item('Cooler AM9')]);
    assert.strictEqual(r.ok, false);
    assert.match(r.message, /compatível/);
  });
  await t.test('peças mantidas incompatíveis entre si', async () => {
    const r = await ask([item('CPU AM5'), item('Cooler AM4')]);
    assert.strictEqual(r.ok, false);
    assert.match(r.message, /entre si/);
  });
  await t.test('sem processador que sirva à placa e ao cooler mantidos', async () => {
    const r = await ask([item('Placa AM5'), item('Cooler AM4')]);
    assert.strictEqual(r.ok, false);
    assert.match(r.message, /cpu/);
  });
  await t.test('orçamento: acha a combinação compatível mais barata', async () => {
    const r = await ask([], 200);
    assert.deepStrictEqual([r.totalCents, r.shortfallCents], [180, 0]);
  });
  await t.test('mantidas acima do orçamento são informadas', async () => {
    const r = await ask([item('Placa AM4')], 600);
    assert.strictEqual(r.shortfallCents, 200);
  });
});
