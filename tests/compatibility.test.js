const { test } = require('node:test');
const assert = require('node:assert');
const { check } = require('./helper').require('services/compatibility');

test('compatibilidade: três estados', () => {
  const status = (parts) => check(parts).map((r) => r.status);
  assert.deepStrictEqual(status({ cpu: { socket: 'AM5' }, motherboard: { socket: 'am5' } }), ['compativel']);
  assert.deepStrictEqual(status({ cpu: { socket: 'AM4' }, motherboard: { socket: 'AM5' } }), ['incompativel']);
  assert.deepStrictEqual(status({ cpu: {}, motherboard: {} }), ['nao_verificada']);
  assert.deepStrictEqual(status({ gpu: { recommended_psu_w: 650 }, psu: { watts: 550 } }), ['incompativel', 'nao_verificada']);
});
