// ============================================================
// FRIZON BARBER — dados editáveis do site
// Tudo que aparece como "A informar" é placeholder: preencha aqui
// e o site inteiro (contato, rodapé, mapa, SEO) se atualiza.
// ============================================================

const env = import.meta.env;

export const site = {
  brand: {
    name: 'Frizon Barber',
    slogan: 'Corte de respeito.',
    closing: 'FRIZON BARBER — CORTE DE RESPEITO.',
    description:
      'Barbearia com corte masculino, degradê, barba e acabamento em um ambiente onde respeito, confiança e propósito fazem parte da experiência.',
  },

  // URL pública (SEO). Pode ser sobrescrita por VITE_SITE_URL.
  url: (env.VITE_SITE_URL || 'https://pablosantos5487.github.io/BarberFrizon').replace(/\/$/, ''),

  // Somente dígitos, com DDI+DDD (ex.: 5551999999999). Defina em VITE_WHATSAPP_NUMBER.
  // Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta,
  // e a pessoa escolhe o contato.
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),

  contact: {
    phoneDisplay: '', // ex.: '(51) 99999-9999'
    phoneHref: '', // ex.: '+5551999999999'
    email: '',
    address: {
      street: '', // ex.: 'Rua Exemplo, 123 - Centro'
      city: '', // ex.: 'Sua cidade'
      state: '', // ex.: 'RS'
      zip: '',
    },
  },

  social: {
    instagram: { handle: '', url: '' }, // ex.: { handle: '@frizonbarber', url: 'https://instagram.com/...' }
  },

  // time: null => "A definir". Ex.: '09:00 às 19:00'
  hours: [
    { days: 'Segunda a sexta', time: null },
    { days: 'Sábado', time: null },
    { days: 'Domingo', time: null },
  ],

  // Ordem igual à da página.
  nav: [
    { id: 'inicio', label: 'Início' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'sobre', label: 'Sobre nós' },
    { id: 'essencia', label: 'Nossa essência' },
    { id: 'galeria', label: 'Galeria' },
    { id: 'contato', label: 'Contato' },
  ],
};

export function getFullAddress() {
  const { street, city, state } = site.contact.address;
  return [street, [city, state].filter(Boolean).join(' - ')].filter(Boolean).join(', ');
}
