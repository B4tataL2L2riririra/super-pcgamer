const { test, beforeEach } = require('node:test');
const assert = require('node:assert');

const data = new Map();
global.localStorage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
const p = require('../docs/js/projects');
beforeEach(() => data.clear());

const item = (category, name) => ({ category, name, productId: null, priceCents: 100 });
const create = () => p.createProject({ name: 'A', type: 'ambos' }).id;
const stored = () => p.loadProjects()[0];

test('C2: categorias diferentes se combinam, inclusive no roteiro de upgrades', () => {
  const id = create(), a = p.openDraft(id), b = p.openDraft(id);
  a.save({ components: [item('cpu', 'x')], upgrades: [item('gpu', 'u1')] });
  b.save({ components: [item('gpu', 'y')], upgrades: [item('ram', 'u2')] });
  assert.deepStrictEqual(stored().components.map((i) => i.name), ['x', 'y']);
  assert.deepStrictEqual(stored().upgrades.map((i) => i.name), ['u1', 'u2']);
  assert.strictEqual(stored().totalCents, 200);
});

test('C2: mesma unidade gera conflito e resolução confere o valor visto', () => {
  const id = create(), a = p.openDraft(id), b = p.openDraft(id);
  a.save({ notes: 'um' });
  assert.deepStrictEqual(b.save({ notes: 'dois' }), { conflict: true });
  b.save({ budgetCents: 500 });
  assert.strictEqual(stored().notes, 'um');
  assert.strictEqual(stored().budgetCents, 500);
  assert.strictEqual(p.resolveConflict(id, 'notes', true, JSON.stringify('antigo')), 'changed');
  assert.strictEqual(p.resolveConflict(id, 'notes', true, JSON.stringify('um')), 'ok');
  assert.strictEqual(stored().notes, 'dois');
});

test('C2: excluído não volta; alertas de peças antigas são descartados', () => {
  const id = create(), a = p.openDraft(id);
  const sent = p.itemsSignature(a.project);
  a.save({ components: [item('cpu', 'x')] });
  p.saveAlerts(id, sent, ['antigo']);
  assert.deepStrictEqual(stored().alerts, []);
  p.removeProject(id);
  assert.deepStrictEqual(a.save({ notes: 'z' }), { deleted: true });
  p.saveAlerts(id, p.itemsSignature(a.project), ['x']);
  assert.deepStrictEqual(p.loadProjects(), []);
});
