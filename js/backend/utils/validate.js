PCSim.define('utils/validate', (module, exports, require) => {
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; this.expose = true; }
}
const fail = (message) => { throw new HttpError(400, message); };
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function text(value, field, max, required = false) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') fail(`${field}: deve ser texto.`);
  value = value.trim();
  if (required && !value) fail(`${field}: obrigatório.`);
  if (value.length > max) fail(`${field}: máximo de ${max} caracteres.`);
  return value;
}

function url(value, field) {
  const v = text(value, field, 500);
  if (v && !/^https?:\/\//i.test(v)) fail(`${field}: use um endereço http(s).`);
  return v;
}

function cents(value, field) {
  if (!Number.isSafeInteger(value) || value < 0) fail(`${field}: inteiro em centavos, 0 ou mais.`);
  return value;
}

function product(input) {
  if (!isObject(input)) fail('Produto inválido.');
  const image = text(input.image, 'image', 500);
  if (image && !/^(https?:\/\/|assets\/)/i.test(image)) fail('image: use http(s) ou assets/.');
  const specs = input.specs ?? {};
  if (!isObject(specs) || Object.keys(specs).length > 50) fail('specs: objeto com até 50 itens.');
  for (const [k, v] of Object.entries(specs)) {
    if (k.length > 60 || !['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200) {
      fail(`specs.${k.slice(0, 60)}: valor inválido.`);
    }
  }
  if (!['real', 'referencia', 'personalizado'].includes(input.type)) {
    fail('type: use real, referencia ou personalizado.');
  }
  return {
    name: text(input.name, 'name', 150, true),
    brand: text(input.brand, 'brand', 80),
    model: text(input.model, 'model', 100),
    category: text(input.category, 'category', 40, true),
    description: text(input.description, 'description', 1000),
    image, specs, type: input.type
  };
}

module.exports = { HttpError, fail, isObject, text, url, cents, product };
});
