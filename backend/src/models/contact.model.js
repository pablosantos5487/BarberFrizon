import { cleanText, isValidEmail, normalizePhone } from '../utils/validators.js';

/** Valida uma mensagem de contato. Devolve { data, errors }. */
export function parseContact(input = {}) {
  const errors = [];
  const add = (field, message) => errors.push({ field, message });

  const name = cleanText(input.name);
  if (name.length < 2) add('name', 'Informe seu nome.');
  else if (name.length > 80) add('name', 'O nome é longo demais.');

  const phone = normalizePhone(input.phone);
  if (!phone) add('phone', 'Informe um telefone com DDD.');

  let email = null;
  if (input.email) {
    email = cleanText(input.email);
    if (!isValidEmail(email)) add('email', 'E-mail inválido.');
  }

  const message = cleanText(input.message);
  if (message.length < 5) add('message', 'Escreva uma mensagem.');
  else if (message.length > 1000) add('message', 'A mensagem é longa demais (máximo 1000 caracteres).');

  return { data: { name, phone, email, message }, errors };
}
