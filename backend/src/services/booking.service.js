import { env, isProd } from '../config/env.js';
import { parseBooking } from '../models/booking.model.js';
import { validationError } from '../utils/AppError.js';
import { professionalIds, serviceIds } from './catalog.service.js';
import { storage } from './storage.js';

export async function createBooking(input) {
  const { data, errors } = parseBooking(input, {
    serviceIds: serviceIds(),
    professionalIds: professionalIds(),
    timezone: env.timezone,
  });
  if (errors.length) throw validationError(errors);

  const result = await storage.saveBooking(data);

  // Sem banco, o pedido não fica guardado em lugar nenhum. Em desenvolvimento
  // mostramos no console só para facilitar os testes (nunca em produção: tem telefone).
  if (!result.stored && !isProd) {
    console.log('[bookings] pedido validado (não persistido):', data);
  }

  return {
    persisted: result.stored,
    message: result.stored
      ? 'Pedido registrado. A equipe confirmará o horário com você.'
      : 'Pedido validado, mas o armazenamento ainda não está configurado.',
    data: {
      id: result.id ?? null,
      serviceId: data.serviceId,
      professionalId: data.professionalId,
      date: data.date,
      time: data.time,
    },
  };
}
