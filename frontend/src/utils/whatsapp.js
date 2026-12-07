import { site } from '../data/site';
import { formatDateBR } from './format';

// Sem número configurado, wa.me/?text= abre o WhatsApp com a mensagem pronta
// e a pessoa escolhe o contato. Com número, abre direto a conversa.
export function buildWhatsAppUrl(message = '') {
  const text = encodeURIComponent(message);
  return site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export const GREETING_MESSAGE = 'Olá, Frizon Barber! Vim pelo site e gostaria de agendar um horário.';

export function buildBookingMessage({ serviceName, professionalName, date, time, name }) {
  const lines = ['Olá, Frizon Barber! Gostaria de agendar um horário:'];
  if (serviceName) lines.push(`Serviço: ${serviceName}`);
  if (professionalName) lines.push(`Profissional: ${professionalName}`);
  if (date) lines.push(`Data desejada: ${formatDateBR(date)}`);
  if (time) lines.push(`Horário desejado: ${time}`);
  if (name) lines.push(`Nome: ${name}`);
  return lines.join('\n');
}
