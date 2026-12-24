const express = require('express');
const { db } = require('../database/db');
const c = require('../services/catalog');

const router = express.Router();

router.get('/categories', (req, res) =>
  res.json(db.prepare('SELECT id, name, grp FROM categories ORDER BY grp, name').all()));
router.get('/stores', (req, res) =>
  res.json(db.prepare('SELECT id, name FROM stores ORDER BY name').all()));
router.post('/stores', (req, res) => res.status(201).json(c.saveStore(req.body)));

router.get('/offers', (req, res) =>
  res.json(c.listProducts().flatMap((p) => p.offers)));
router.get('/offers/:productId', (req, res) => res.json(c.getProduct(req.params.productId).offers));
router.post('/offers', (req, res) => res.status(201).json(c.createOffer(req.body)));

router.delete('/offers/:id', (req, res) => { c.deleteOffer(req.params.id); res.status(204).end(); });
router.get('/history/:productId', (req, res) => res.json(c.priceHistory(req.params.productId)));

router.get('/products/export', (req, res) => res.json({ version: 1, products: c.listProducts() }));
router.post('/products/import', (req, res) => res.json(c.importProducts(req.body?.products)));

router.get('/products', (req, res) => res.json(c.listProducts(req.query)));
router.get('/products/:id', (req, res) => res.json(c.getProduct(req.params.id)));
router.post('/products', (req, res) => res.status(201).json(c.createProduct(req.body)));
router.put('/products/:id', (req, res) => res.json(c.updateProduct(req.params.id, req.body)));
router.delete('/products/:id', (req, res) => { c.deleteProduct(req.params.id); res.status(204).end(); });

module.exports = router;
