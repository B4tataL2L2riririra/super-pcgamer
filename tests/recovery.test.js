const { test, beforeEach } = require('node:test');
const assert = require('node:assert');

const data = new Map();
let failOn = null;
global.localStorage = {
  getItem: (k) => data.get(k) ?? null,
  setItem: (k, v) => { if (k === failOn) throw new Error('cota'); data.set(k, v); }
};
const p = require('../docs/js/projects');
beforeEach(() => { data.clear(); failOn = null; });

const good = (id) => ({ id, name: 'Projeto ' + id, type: 'pc' });
const bad = { id: 'x', name: '', type: 'pc', notes: 'não perder', extra: { a: 1 } };
const main = () => JSON.parse(data.get('projects'));
const recovery = () => JSON.parse(data.get('projects_recovery') ?? '[]');

test('C1: projeto inválido não bloqueia os demais e é preservado', () => {
  data.set('projects', JSON.stringify([good('a'), bad, null, good('b')]));
  assert.deepStrictEqual(p.loadProjects().map((x) => x.id), ['a', 'b']);
  const created = p.createProject({ name: 'Novo', type: 'sim' });
  p.openDraft('a').save({ notes: 'editado' });
  p.duplicateProject(created);
  p.removeProject('b');
  p.importProjects(JSON.stringify({ projects: [good('c')] }));
  assert.strictEqual(p.loadProjects().length, 4);
  assert.deepStrictEqual(main().filter((x) => x === null || x.id === 'x'), [bad, null]);
  assert.deepStrictEqual(recovery().map((t) => JSON.parse(t)), [bad, null]);
});

test('C1: conteúdo ilegível é copiado antes de ser substituído', () => {
  for (const raw of ['[{"id":"a","name":"Bo', '{}', 'null']) {
    data.clear();
    data.set('projects', raw);
    assert.deepStrictEqual(p.loadProjects(), []);
    assert.strictEqual(data.get('projects'), raw, 'só ler não altera');
    p.createProject({ name: 'Novo', type: 'pc' });
    assert.deepStrictEqual(recovery(), [raw]);
    assert.strictEqual(p.loadProjects().length, 1);
  }
});

test('C1: sem conseguir copiar, nada é sobrescrito', () => {
  data.set('projects', '[quebrado');
  failOn = 'projects_recovery';
  assert.deepStrictEqual(p.loadProjects(), []);
  assert.throws(() => p.createProject({ name: 'Novo', type: 'pc' }));
  assert.strictEqual(data.get('projects'), '[quebrado');
});

test('C1: projeto válido sem id mantém o mesmo id', () => {
  data.set('projects', JSON.stringify([{ name: 'Sem id', type: 'pc' }]));
  const { id } = p.loadProjects()[0];
  assert.strictEqual(p.loadProjects()[0].id, id);
  p.removeProject(id);
  assert.deepStrictEqual(p.loadProjects(), []);
});
