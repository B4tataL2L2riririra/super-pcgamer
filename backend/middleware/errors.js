function notFound(req, res) {
  res.status(404).json({ error: 'Rota não encontrada.' });
}

// O Express reconhece o tratador de erros pelos 4 parâmetros.
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.expose && err.status === status && err.type === undefined
      ? err.message
      : status === 413 ? 'Arquivo grande demais (máximo 1 MB).'
      : status < 500 ? 'Requisição inválida.' : 'Erro interno do servidor.'
  });
}

module.exports = { notFound, errorHandler };
