import {
  cleanText,
  isValidDate,
  isValidTime,
  normalizePhone,
  todayInTimezone,
} from '../utils/validators.js';

/**
 * Valida e normaliza um pedido de agendamento.
 * Devolve { data, errors }. Se errors não estiver vazio, data deve ser ignorado.
 *
 * Formato de um agendamento (para quando houver banco de dados):
 * { serviceId, professionalId|null, date: 'YYYY-MM-DD', time: 'HH:MM', name, phone (só dígitos) }
 */
export function parseBooking(input = {}, { serviceIds, professionalIds, timezone }) {
  const errors = [];
  const add = (field, message) => errors.push({ field, message });

  const serviceId = cleanText(input.serviceId);
  if (!serviceId) add('serviceId', 'Escolha um serviço.');
  else if (!serviceIds.includes(serviceId)) add('serviceId', 'Serviço inválido.');

  let professionalId = null;
  if (input.professionalId) {
    professionalId = cleanText(input.professionalId);
    if (!professionalIds.includes(professionalId)) add('professionalId', 'Profissional inválido.');
  }

  const date = cleanText(input.date);
  if (!date) add('date', 'Escolha uma data.');
  else if (!isValidDate(date)) add('date', 'Data inválida.');
  else if (date < todayInTimezone(timezone)) add('date', 'Escolha uma data a partir de hoje.');

  const time = cleanText(input.time);
  if (!time) add('time', 'Informe o horário desejado.');
  else if (!isValidTime(time)) add('time', 'Horário inválido.');

  const name = cleanText(input.name);
  if (name.length < 2) add('name', 'Informe seu nome.');
  else if (name.length > 80) add('name', 'O nome é longo demais.');

  const phone = normalizePhone(input.phone);
  if (!phone) add('phone', 'Informe um telefone com DDD.');

  return { data: { serviceId, professionalId, date, time, name, phone }, errors };
}
