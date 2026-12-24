// Gera js/backend.js a partir de backend/ e data/. Rode "npm run build" após mudar qualquer um.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');

const MODULES = ['backend/database/db.js', 'backend/database/seed.js', 'backend/utils/validate.js',
  'backend/middleware/errors.js', 'backend/router.js', 'backend/services/catalog.js', 'backend/services/compatibility.js',
  'backend/services/recommend.js', 'backend/services/performance.js', 'backend/routes/system.js',
  'backend/routes/catalog.js', 'backend/routes/builder.js'];

function bundle() {
  const parts = MODULES.map((file) =>
    `${JSON.stringify(file)}: function (module, exports, require, process, __dirname) {\n${read(file)}\n}`);
  const data = Object.fromEntries(['data/categories.json', 'data/catalogo.json', 'data/lojas.json', 'package.json']
    .map((file) => [file, file === 'package.json' ? { version: JSON.parse(read(file)).version } : JSON.parse(read(file))]));
  return '// ARQUIVO GERADO por scripts/build-static.js. Não edite.\n' +
    `window.PCSR_SCHEMA = ${JSON.stringify(read('backend/database/schema.sql'))};\n` +
    `window.PCSR_DATA = ${JSON.stringify(data)};\n` +
    `window.PCSR_MODULES = {\n${parts.join(',\n')}\n};\n`;
}

if (require.main === module) {
  fs.writeFileSync(path.join(root, 'js/backend.js'), bundle());
  fs.copyFileSync(path.join(root, 'node_modules/sql.js/dist/sql-asm.js'), path.join(root, 'vendor/sql-asm.js'));
}
module.exports = { bundle };
