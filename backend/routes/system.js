const { Router } = require('../router');
const { checkConnection } = require('../database/db');
const { version } = require('../../package.json');

const router = Router();

router.get('/health', (req, res) => {
  checkConnection(); // se falhar, o tratador de erros responde 500
  res.json({ status: 'ok', database: 'ok' });
});

router.get('/version', (req, res) => res.json({ version }));

module.exports = router;
