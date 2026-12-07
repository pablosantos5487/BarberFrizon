import { listProfessionals, listServices, listTestimonials } from '../services/catalog.service.js';

export const getServices = (req, res) => res.json({ data: listServices() });
export const getProfessionals = (req, res) => res.json({ data: listProfessionals() });
export const getTestimonials = (req, res) => res.json({ data: listTestimonials() });
