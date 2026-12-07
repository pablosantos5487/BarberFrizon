// Cliente da API REST. Em desenvolvimento o Vite faz proxy de /api para o backend.
// Em produção, defina VITE_API_URL (ex.: https://api.seudominio.com.br).
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TIMEOUT_MS = 10000;

async function request(path, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(`${BASE}/api${path}`, {
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      ...options,
    });
    const body = await res.json().catch(() => null);

    if (!res.ok) {
      const error = new Error(body?.error?.message || 'Não foi possível concluir a solicitação.');
      error.status = res.status;
      error.details = body?.error?.details || [];
      throw error;
    }
    return body;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  getServices: () => request('/services').then((r) => r.data),
  getProfessionals: () => request('/professionals').then((r) => r.data),
  getTestimonials: () => request('/testimonials').then((r) => r.data),
  createBooking: (payload) => request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  sendContact: (payload) => request('/contacts', { method: 'POST', body: JSON.stringify(payload) }),
};
