// DEPOIMENTOS DE EXEMPLO (placeholders). Não são clientes reais.
// Substitua pelos reais (com autorização) e troque placeholder para false:
// o selo "Exemplo" some automaticamente.
import { publicAsset } from '../utils/publicAsset';

export const testimonials = [
  {
    id: 't1',
    name: 'Nome do cliente',
    text: 'Aqui entra o depoimento real de um cliente sobre o atendimento, o corte e o ambiente.',
    rating: 5,
    photo: publicAsset('/images/testimonials/client-1.jpg'),
    placeholder: true,
  },
  {
    id: 't2',
    name: 'Nome do cliente',
    text: 'Aqui entra outro depoimento real. Peça aos clientes que contem como foi a experiência.',
    rating: 5,
    photo: publicAsset('/images/testimonials/client-2.jpg'),
    placeholder: true,
  },
  {
    id: 't3',
    name: 'Nome do cliente',
    text: 'Aqui entra mais um depoimento real, com a foto do cliente se ele autorizar.',
    rating: 5,
    photo: publicAsset('/images/testimonials/client-3.jpg'),
    placeholder: true,
  },
];
