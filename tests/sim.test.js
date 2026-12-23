const { test } = require('node:test');
const assert = require('node:assert');
const { simRequirements } = require('../js/sim-builder');
const { check } = require('./helper').require('services/compatibility');

test('simulador: requisitos e regras', () => {
  const text = simRequirements({ modality: 'rally', cockpit: 'completo' }, [{ category: 'wheel' }]).join(' ');
  assert.match(text, /freio de mão/);
  assert.doesNotMatch(text, /Necessário: volante/);
  const [rule] = check({ 'base-dd': { torque_nm: 15 }, cockpit: { max_torque_nm: 12 } });
  assert.strictEqual(rule.status, 'incompativel');
});
