const { test, before, after } = require('node:test');
const assert = require('node:assert');

process.env.DB_PATH = ':memory:';
const app = require('../backend/server');

let server, base;
before((t, done) => {
  server = app.listen(0, '127.0.0.1', () => {
    base = `http://127.0.0.1:${server.address().port}`;
    done();
  });
});
after(() => server.close());

test('health confirma servidor e banco', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok', database: 'ok' });
});

test('version retorna a versão do package.json', async () => {
  const res = await fetch(`${base}/api/version`);
  assert.strictEqual((await res.json()).version, require('../package.json').version);
});

test('rota inexistente da API retorna 404 em JSON', async () => {
  const res = await fetch(`${base}/api/nada`);
  assert.strictEqual(res.status, 404);
  assert.ok((await res.json()).error);
});

test('página inicial é servida', async () => {
  const res = await fetch(base);
  assert.strictEqual(res.status, 200);
});
