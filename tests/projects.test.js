const { test } = require('node:test');
const assert = require('node:assert');

const data = new Map();
global.localStorage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
const p = require('../docs/js/projects');

test('projetos: salvar, duplicar, excluir e importar', () => {
  const first = p.createProject({ name: 'Teste', type: 'pc', budgetCents: 500000 });
  p.duplicateProject(first);
  assert.strictEqual(p.loadProjects().length, 2);
  const file = JSON.stringify({ projects: [first, { name: '', type: 'pc' }] });
  assert.deepStrictEqual(p.importProjects(file), { imported: 0, duplicates: 1, errors: 1 });
  p.removeProject(first.id);
  assert.deepStrictEqual(p.importProjects(file), { imported: 1, duplicates: 0, errors: 1 });
  assert.throws(() => p.importProjects('{x'));
  assert.throws(() => p.clean({ name: 'x', type: 'toString' }));
});
