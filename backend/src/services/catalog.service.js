import { professionals, services, testimonials } from '../config/catalog.js';

export const listServices = () => services;
export const listProfessionals = () => professionals;
export const listTestimonials = () => testimonials;

export const serviceIds = () => services.map((s) => s.id);
export const professionalIds = () => professionals.map((p) => p.id);
