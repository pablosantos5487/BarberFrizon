import rateLimit from 'express-rate-limit';

const message = { error: { message: 'Muitas requisições. Tente novamente em instantes.' } };

// Limite geral da API.
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message,
});

// Limite mais rígido para envios (agendamento e contato), contra spam.
export const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message,
});
