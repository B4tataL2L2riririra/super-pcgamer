const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const { bundle } = require('../scripts/build-static');

test('site estático: docs/js/backend.js está em dia com backend/ e data/', () => {
  const current = fs.readFileSync(`${__dirname}/../docs/js/backend.js`, 'utf8').replace(/\r\n/g, '\n');
  assert.ok(current === bundle(), 'rode "npm run build"');
});
