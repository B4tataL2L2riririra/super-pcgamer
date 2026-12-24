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

// Especificações numéricas aceitam "750", "750 W" ou "8,5 Nm". O que não for número vira "sem dado".
const UNITS = { watts: 'w', recommended_psu_w: 'w', tdp_w: 'w', max_tdp_w: 'w', length_mm: 'mm', max_gpu_mm: 'mm',
  height_mm: 'mm', max_cooler_mm: 'mm', torque_nm: 'nm', max_torque_nm: 'nm', capacity_gb: 'gb', max_memory_gb: 'gb',
  modules: '', memory_slots: '', m2_slots: '', sata_ports: '', pcie_8pin: '', pcie_16pin: '', score: '' };
function num(value, unit = '') {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? value : undefined;
  if (typeof value !== 'string') return undefined;
  const match = value.trim().match(/^(\d+(?:[.,]\d+)?)\s*([a-z]*)$/i);
  if (!match || (match[2] && match[2].toLowerCase() !== unit)) return undefined;
  return Number(match[1].replace(',', '.'));
}

function product(input) {
  if (!isObject(input)) fail('Produto inválido.');
  const image = text(input.image, 'image', 500);
  if (image && !/^(https?:\/\/|assets\/)/i.test(image)) fail('image: use http(s) ou assets/.');
  const specs = input.specs ?? {};
  if (!isObject(specs) || Object.keys(specs).length > 50) fail('specs: objeto com até 50 itens.');
  for (const [k, v] of Object.entries(specs)) {
    if (k.length > 60 || !['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200 ||
        (typeof v === 'number' && !Number.isFinite(v))) {
      fail(`specs.${k.slice(0, 60)}: valor inválido.`);
    }
  }
  const clean = Object.fromEntries(Object.entries(specs).map(([k, value]) =>
    [k, Object.hasOwn(UNITS, k) ? num(value, UNITS[k]) ?? value : value]));
  if (!['real', 'referencia', 'personalizado'].includes(input.type)) {
    fail('type: use real, referencia ou personalizado.');
  }
  return {
    name: text(input.name, 'name', 150, true),
    brand: text(input.brand, 'brand', 80),
    model: text(input.model, 'model', 100),
    category: text(input.category, 'category', 40, true),
    description: text(input.description, 'description', 1000),
    image, specs: clean, type: input.type
  };
}

module.exports = { HttpError, fail, isObject, text, url, cents, product, num };
