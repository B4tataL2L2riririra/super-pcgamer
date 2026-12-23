const path = require('node:path');
const express = require('express');
const system = require('./routes/system');
const catalog = require('./routes/catalog');
const { seedBase } = require('./database/seed');
seedBase();
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use('/api', system);
app.use('/api', catalog);
app.use('/api/builder', require('./routes/builder'));
app.use('/api', notFound);
app.use(express.static(path.join(__dirname, '..', 'docs')));
app.use(errorHandler);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  // Só este computador por padrão. Para abrir no celular: HOST=0.0.0.0
  const HOST = process.env.HOST || '127.0.0.1';
  app.listen(PORT, HOST, (error) => {
    if (error) {
      console.error(`Não foi possível iniciar: ${error.message}`);
      process.exit(1);
    }
    console.log(`Servidor em http://localhost:${PORT}`);
  });
}

module.exports = app;
