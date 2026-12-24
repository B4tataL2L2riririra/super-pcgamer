const express = require('express');
const { getProduct, listProducts } = require('../services/catalog');
const { check } = require('../services/compatibility');
const { recommend } = require('../services/recommend');
const { performance } = require('../services/performance');
const v = require('../utils/validate');

const router = express.Router();

router.post('/compatibility', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const parts = {}, unknown = [];
  for (const item of items) {
    let product;
    try { product = getProduct(item?.productId); } catch (error) { if (error.status !== 404) throw error; }
    // O id pode apontar para outro item em um projeto importado: confere o nome.
    if (product && product.name === item.name) parts[product.category] = product.specs;
    else unknown.push({ rule: 'Catálogo', status: 'nao_verificada',
      message: `${String(item?.name).slice(0, 150)}: não está neste catálogo.` });
  }
  res.json([...check(parts), ...unknown]);
});

router.post('/recommend', (req, res) => {
  const b = req.body ?? {};
  if (!['pc', 'sim', 'ambos'].includes(b.type)) v.fail('type inválido.');
  if (!v.cents(b.budgetCents, 'budgetCents')) v.fail('Defina um orçamento maior que zero.');
  const items = b.items ?? [];
  if (!Array.isArray(items) || items.length > 200) v.fail('Envie "items" como lista.');
  const products = listProducts(), unknown = [];
  const current = items.map((item) => {
    const name = v.text(item?.name, 'name', 150, true);
    const category = v.text(item.category, 'category', 40);
    // Mesmo cuidado da rota de compatibilidade: id, nome e categoria precisam bater.
    const found = products.find((p) => p.id === item.productId && p.name === name && p.category === category);
    if (!found) unknown.push(`${name}: não está neste catálogo, compatibilidade não verificada.`);
    return { name, category, specs: found?.specs ?? {}, keep: item.keep !== false,
      priceCents: v.cents(item.priceCents ?? 0, 'priceCents') };
  });
  const result = recommend(products, { ...b, current });
  if (result.ok) result.unverified.push(...unknown);
  res.json(result);
});

// Marca, antes de escolher, quais produtos entrariam em conflito com o que já está montado.
router.post('/options', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const products = listProducts();
  const chosen = items.map((i) => products.find((p) => p.id === i?.productId && p.name === i.name)).filter(Boolean);
  const bad = (parts) => check(parts).filter((r) => r.status === 'incompativel').map((r) => `${r.rule}: ${r.message}`);
  const result = {};
  for (const product of products) {
    const others = Object.fromEntries(chosen.filter((p) => p.category !== product.category).map((p) => [p.category, p.specs]));
    const before = bad(others);
    const found = bad({ ...others, [product.category]: product.specs }).filter((m) => !before.includes(m));
    if (found.length) result[product.id] = found.join(' ');
  }
  res.json(result);
});

router.post('/performance', (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items.slice(0, 100) : [];
  const specs = (category) => {
    const item = items.find((i) => i?.category === category);
    if (!item) return undefined;
    try {
      const product = getProduct(item.productId);
      return product.name === item.name ? product.specs : undefined;
    } catch (error) { if (error.status !== 404) throw error; return undefined; }
  };
  res.json(performance(specs('cpu'), specs('gpu')));
});

module.exports = router;
