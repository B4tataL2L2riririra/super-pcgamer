// Roteador mínimo das rotas /api: usado pelo site (js/local-api.js) e pelos testes.
const errors = require('./middleware/errors');

function Router() {
  const routes = [];
  const add = (method) => (path, handler) => routes.push({ method, path, handler });
  return { routes, get: add('GET'), post: add('POST'), put: add('PUT'), delete: add('DELETE') };
}

const allRoutes = (system, catalog, builder) =>
  [['', system], ['', catalog], ['/builder', builder]]
    .flatMap(([prefix, router]) => router.routes.map((r) => ({ ...r, path: prefix + r.path })));

function dispatch(routes, url, options = {}) {
  const { pathname, searchParams } = new URL(url, 'http://local');
  const method = (options.method || 'GET').toUpperCase();
  const path = pathname.slice('/api'.length);
  let status = 200, body = null;
  const res = {
    status(code) { status = code; return res; },
    json(value) { body = JSON.stringify(value); return res; },
    end() { return res; }
  };
  const req = { params: {}, query: Object.fromEntries(searchParams), body: undefined };
  try {
    if (options.body) {
      try { req.body = JSON.parse(options.body); }
      catch { throw Object.assign(new Error('JSON'), { status: 400, type: 'entity.parse.failed' }); }
    }
    const route = routes.find((r) => {
      if (r.method !== method) return false;
      const names = [];
      const pattern = r.path.replace(/:(\w+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
      const match = path.match(new RegExp(`^${pattern}$`));
      if (match) names.forEach((n, i) => { req.params[n] = decodeURIComponent(match[i + 1]); });
      return !!match;
    });
    if (route) route.handler(req, res);
    else errors.notFound(req, res);
  } catch (error) { errors.errorHandler(error, req, res); }
  return { status, body: status === 204 ? null : body, method, path };
}

module.exports = { Router, allRoutes, dispatch };
