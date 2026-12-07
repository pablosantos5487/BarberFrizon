// Erro "esperado", com status HTTP e detalhes opcionais por campo.
export class AppError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.details = details;
  }
}

export const validationError = (details) =>
  new AppError(422, 'Alguns campos precisam de atenção.', details);
