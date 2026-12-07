import { createBooking } from '../services/booking.service.js';

export async function postBooking(req, res) {
  const { persisted, message, data } = await createBooking(req.body);
  // 201 só quando realmente gravado; 202 = recebido e validado, sem armazenamento ativo.
  res.status(persisted ? 201 : 202).json({ persisted, message, data });
}
