const { db } = require('./db');
const categories = require('../../data/categories.json');
const STORES = ['KaBuM!', 'Pichau', 'Terabyte', 'Amazon Brasil', 'Mercado Livre'];

// Pode rodar várias vezes: não duplica nada.
function seedBase() {
  const cat = db.prepare('INSERT OR IGNORE INTO categories (id, name, grp) VALUES (?, ?, ?)');
  for (const c of categories) cat.run(c.id, c.name, c.grp);
  const store = db.prepare('INSERT OR IGNORE INTO stores (name) VALUES (?)');
  for (const name of STORES) store.run(name);
}

module.exports = { seedBase };

if (require.main === module) {
  seedBase();
  const { importProducts } = require('../services/catalog');
  console.log(importProducts(require('../../data/products.json').products));
}
