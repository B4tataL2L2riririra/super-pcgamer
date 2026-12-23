// Carrega no Node os mesmos scripts que o index.html carrega, para testar sem o navegador.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');
const root = path.join(__dirname, '..');

const data = new Map();
global.localStorage ??= { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)) };
global.initSqlJs = require('../vendor/sql-asm.js');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const [, file] of html.matchAll(/src="(js\/backend\/[^"]+)"/g)) {
  vm.runInThisContext(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
}
const [pcsim, server] = vm.runInThisContext('[PCSim, localServer]');

// Adaptador HTTP só para os testes da API.
const app = {
  listen: (port, host, done) => http.createServer(async (req, res) => {
    if (!req.url.startsWith('/api/')) return res.end(html);
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    try {
      const out = await server.request(req.url.slice(4), { method: req.method,
        body: chunks.length ? Buffer.concat(chunks).toString() : undefined });
      res.statusCode = out.status;
      res.end(out.status === 204 ? undefined : JSON.stringify(out.data));
    } catch (error) {
      res.statusCode = error.status || 500;
      res.end(JSON.stringify({ error: error.message }));
    }
  }).listen(port, host, done)
};

module.exports = { require: pcsim.require, request: server.request, app, data };
