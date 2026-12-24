const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { bundle } = require('../scripts/build-static');
const root = path.join(__dirname, '..');

// catalogo.json e lojas.json são lidos ao vivo pelo site: editar esses dois não exige build.
const stable = (code) => code.replace(/^window\.PCSR_DATA = (.*);$/m, (_, json) => {
  const data = JSON.parse(json);
  delete data['data/catalogo.json'];
  delete data['data/lojas.json'];
  return JSON.stringify(data);
});

test('js/backend.js está em dia com backend/', () => {
  const current = fs.readFileSync(path.join(root, 'js/backend.js'), 'utf8').replace(/\r\n/g, '\n');
  assert.ok(stable(current) === stable(bundle()), 'rode "npm run build"');
});

test('index.html: todo CSS e JavaScript referenciado existe, com caminho relativo', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const files = [...html.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(files.length > 10);
  for (const file of files) assert.ok(!file.startsWith('/') && fs.existsSync(path.join(root, file)), file);
});

test('data/: catálogo e lojas são JSON válido', () => {
  const read = (name) => JSON.parse(fs.readFileSync(path.join(root, 'data', name), 'utf8'));
  const { products } = read('catalogo.json');
  assert.strictEqual(new Set(products.map((p) => p.id)).size, products.length);
  for (const store of read('lojas.json')) assert.ok(store.nome && store.busca.includes('{q}'));
});
