// Mini-carregador: mantém os módulos do backend (require/module.exports) funcionando sem Node.
const PCSim = (() => {
  const factories = {}, cache = {};
  const load = (name) => {
    if (!cache[name]) {
      const module = cache[name] = { exports: {} };
      const require = (path) => {
        const parts = name.split('/').slice(0, -1);
        for (const part of path.split('/')) {
          if (part === '..') parts.pop(); else if (part !== '.') parts.push(part);
        }
        return load(parts.join('/'));
      };
      factories[name](module, module.exports, require);
    }
    return cache[name].exports;
  };
  return { define: (name, factory) => { factories[name] = factory; }, require: load };
})();
