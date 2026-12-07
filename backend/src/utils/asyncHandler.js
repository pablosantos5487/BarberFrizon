// Encaminha erros de funções async para o middleware de erro do Express.
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
