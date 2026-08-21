/**
 * Middleware de tratamento global de erros.
 * Captura erros não tratados e retorna uma resposta padronizada.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error('Erro não tratado:', err.message);

  // Erros de parse de JSON inválido
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição.' });
  }

  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

module.exports = errorHandler;
