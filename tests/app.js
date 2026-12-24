// Servidor só para os testes: atende /api com as mesmas rotas do site.
const http = require('node:http');
const { allRoutes, dispatch } = require('../backend/router');
require('../backend/database/seed').seedBase();
const routes = allRoutes(require('../backend/routes/system'), require('../backend/routes/catalog'),
  require('../backend/routes/builder'));

module.exports = http.createServer(async (request, response) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const { status, body } = dispatch(routes, request.url, { method: request.method, body: Buffer.concat(chunks).toString() });
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(body);
});
