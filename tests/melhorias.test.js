const { test } = require('node:test');
const assert = require('node:assert');

process.env.DB_PATH = ':memory:';
const data = new Map();
global.localStorage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
const { check } = require('../backend/services/compatibility');
const { recommend } = require('../backend/services/recommend');
const { performance } = require('../backend/services/performance');
const projects = require('../docs/js/projects');
const app = require('../backend/server');

const status = (parts) => check(parts).map((r) => r.status);

test('números com unidade e grafias equivalentes não geram falso alerta', () => {
  assert.deepStrictEqual(status({ gpu: { length_mm: '300 mm' }, case: { max_gpu_mm: '330' } }), ['compativel']);
  assert.deepStrictEqual(status({ motherboard: { form_factor: 'Micro-ATX' }, case: { form_factors: 'mATX, Mini ITX' } }), ['compativel']);
  assert.deepStrictEqual(status({ motherboard: { m2_slots: 1 }, ssd: { interface: 'NVMe' } }), ['compativel']);
  assert.deepStrictEqual(status({ gpu: { length_mm: 'grande' }, case: { max_gpu_mm: 330 } }), ['nao_verificada']);
});

test('regras opcionais de memória, cooler e consumo', () => {
  assert.deepStrictEqual(status({ ram: { memory_type: 'DDR5', capacity_gb: 192, modules: 4 },
    motherboard: { memory_type: 'DDR5', max_memory_gb: 128, memory_slots: 2 } }), ['compativel', 'incompativel', 'incompativel']);
  const rule = check({ cpu: { tdp_w: 120 }, gpu: { tdp_w: 320 }, psu: { watts: 500 } }).find((r) => r.rule === 'Consumo estimado');
  assert.strictEqual(rule.status, 'incompativel');
});

test('nota fora de 0 a 100 não entra no cálculo de desempenho', () => {
  assert.match(performance({ score: 500 }, { score: 80 })[0], /Sem pontuação/);
});

const p = (id, category, priceCents, specs = {}) => ({ id, name: 'p' + id, category, type: 'real', specs, offers: [{ priceCents }] });

test('nível é teto e itens de rally só entram se couberem', () => {
  const catalog = [p(1, 'base-dd', 100, { level: 'Básico' }), p(2, 'base-dd', 200, { level: 'Profissional' }),
    p(3, 'shifter', 50), p(4, 'handbrake', 50)];
  const ask = (extra) => recommend(catalog, { type: 'sim', budgetCents: 1000, modality: 'rally', ...extra });
  assert.ok(ask({ level: 'basico' }).items.some((i) => i.productId === 1));
  assert.ok(ask({ level: 'profissional' }).items.some((i) => i.productId === 2));
  assert.deepStrictEqual(ask({ budgetCents: 100 }).items.map((i) => i.category), ['base-dd']);
  assert.strictEqual(ask({ budgetCents: 100 }).shortfallCents, 0);
});

test('itens do outro tipo ficam guardados e fora do total; renomear mantém o vínculo', () => {
  const item = { productId: 7, name: 'Antigo', category: 'cpu', priceCents: 100 };
  const made = projects.createProject({ name: 'A', type: 'sim', components: [item] });
  assert.deepStrictEqual([made.totalCents, made.components.length], [0, 1]);
  projects.renameProduct(7, 'Antigo', 'Novo');
  assert.strictEqual(projects.loadProjects()[0].components[0].name, 'Novo');
});

test('API: normalização, busca, opções incompatíveis, histórico e exclusão de oferta', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  t.after(() => server.close());
  const call = async (method, path, body) => {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api${path}`, { method,
      headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
    return { status: res.status, body: res.status === 204 ? null : await res.json() };
  };
  const make = async (name, category, specs) =>
    (await call('POST', '/products', { name, category, specs, type: 'personalizado', brand: 'Márca' })).body;
  const cpu = await make('Chip', 'cpu', { socket: 'AM5', tdp_w: '65 W' });
  const board = await make('Placa', 'motherboard', { socket: 'AM4' });
  assert.strictEqual(cpu.specs.tdp_w, 65);
  assert.strictEqual((await call('GET', '/products?q=marca+chip')).body.length, 1);
  const options = (await call('POST', '/builder/options', { items: [{ productId: cpu.id, name: 'Chip' }] })).body;
  assert.deepStrictEqual(Object.keys(options), [String(board.id)]);
  const offer = (await call('POST', '/offers', { productId: cpu.id, store: 'Loja', priceCents: 10 })).body;
  await call('POST', '/offers', { productId: cpu.id, store: 'Loja', priceCents: 20 });
  assert.deepStrictEqual((await call('GET', `/history/${cpu.id}`)).body.map((h) => h.priceCents), [20, 10]);
  assert.strictEqual((await call('DELETE', `/offers/${offer.id}`)).status, 204);
  assert.strictEqual((await call('GET', `/offers/${cpu.id}`)).body.length, 0);
});

test('balanceamento: troca processador e placa juntos e não gasta em gabinete antes da placa de vídeo', () => {
  const socket = recommend([p(1, 'cpu', 600, { socket: 'AM4', score: 40 }), p(2, 'cpu', 1300, { socket: 'AM5', score: 80 }),
    p(3, 'motherboard', 450, { socket: 'AM4' }), p(4, 'motherboard', 800, { socket: 'AM5' })], { type: 'pc', budgetCents: 2100 });
  assert.deepStrictEqual(socket.items.map((i) => i.productId), [2, 4]);
  const share = recommend([p(1, 'gpu', 2000), p(2, 'gpu', 2800), p(3, 'case', 200), p(4, 'case', 1000)], { type: 'pc', budgetCents: 3000 });
  assert.deepStrictEqual(share.items.map((i) => i.productId), [2, 3]);
  assert.ok(share.complete && share.byPrice.includes('gpu'));
});
