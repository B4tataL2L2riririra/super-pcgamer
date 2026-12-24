const { test } = require('node:test');
const assert = require('node:assert');
const { applyUpgrades, compareRows } = require('../docs/js/tools');

test('ferramentas: upgrade troca a categoria e comparação marca diferenças', () => {
  const result = applyUpgrades([{ category: 'gpu', name: 'a' }, { category: 'cpu', name: 'c' }], [{ category: 'gpu', name: 'b' }]);
  assert.deepStrictEqual(result.map((i) => i.name), ['c', 'b']);
  assert.deepStrictEqual(compareRows([{ x: 1, y: 2 }, { x: 1 }]).map((r) => r[2]), [false, true]);
});
