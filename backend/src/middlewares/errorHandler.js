import { isProd } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export function notFound(req, res, next) {
  next(new AppError(404, 'Rota não encontrada.'));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  let error = err;

  if (err?.type === 'entity.parse.failed') error = new AppError(400, 'JSON inválido.');
  else if (err?.type === 'entity.too.large') error = new AppError(413, 'Requisição grande demais.');

  const status = error.status && Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error(error);

  const body = {
    error: {
      message: status >= 500 && isProd ? 'Erro interno do servidor.' : error.message || 'Erro interno do servidor.',
    },
  };
  if (error.details?.length) body.error.details = error.details;

  res.status(status).json(body);
}
