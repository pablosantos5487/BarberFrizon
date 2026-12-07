import { createContact } from '../services/contact.service.js';

export async function postContact(req, res) {
  const { persisted, message } = await createContact(req.body);
  res.status(persisted ? 201 : 202).json({ persisted, message });
}
