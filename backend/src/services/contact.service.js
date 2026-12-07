import { isProd } from '../config/env.js';
import { parseContact } from '../models/contact.model.js';
import { validationError } from '../utils/AppError.js';
import { storage } from './storage.js';

export async function createContact(input) {
  const { data, errors } = parseContact(input);
  if (errors.length) throw validationError(errors);

  const result = await storage.saveContact(data);
  if (!result.stored && !isProd) {
    console.log('[contacts] mensagem validada (não persistida):', data);
  }

  return {
    persisted: result.stored,
    message: result.stored
      ? 'Mensagem recebida.'
      : 'Mensagem validada, mas o armazenamento ainda não está configurado.',
  };
}
