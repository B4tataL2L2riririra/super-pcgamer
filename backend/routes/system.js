const express = require('express');
const { checkConnection } = require('../database/db');
const { version } = require('../../package.json');

const router = express.Router();

router.get('/health', (req, res) => {
  checkConnection(); // se falhar, o tratador de erros responde 500
  res.json({ status: 'ok', database: 'ok' });
});

router.get('/version', (req, res) => res.json({ version }));

module.exports = router;
