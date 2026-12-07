// PLACEHOLDERS editáveis.
// - price: null => o card mostra "Sob consulta". Use número (ex.: 45) quando definir.
// - durationMin: duração estimada em minutos (valores de exemplo).
// Os ids precisam ser os mesmos do backend (backend/src/config/catalog.js).
import { publicAsset } from '../utils/publicAsset';

export const services = [
  {
    id: 'corte-masculino',
    name: 'Corte masculino',
    description: 'Tesoura ou máquina, pensado no seu rosto e no seu estilo.',
    price: null,
    durationMin: 30,
    image: publicAsset('/images/services/service-haircut.jpg'),
    icon: 'scissors',
  },
  {
    id: 'corte-degrade',
    name: 'Corte degradê',
    description: 'Transições limpas e bem definidas, do baixo ao alto.',
    price: null,
    durationMin: 40,
    image: publicAsset('/images/services/service-fade.jpg'),
    icon: 'layers',
  },
  {
    id: 'barba',
    name: 'Barba',
    description: 'Alinhamento, contorno e cuidado para uma barba sempre em ordem.',
    price: null,
    durationMin: 30,
    image: publicAsset('/images/services/service-beard.jpg'),
    icon: 'brush',
  },
  {
    id: 'corte-barba',
    name: 'Corte + barba',
    description: 'O atendimento completo: cabelo e barba na mesma cadeira.',
    price: null,
    durationMin: 60,
    image: publicAsset('/images/services/service-combo.jpg'),
    icon: 'crown',
  },
  {
    id: 'pigmentacao',
    name: 'Pigmentação',
    description: 'Cobertura natural de falhas e fios brancos, realçando o desenho.',
    price: null,
    durationMin: 45,
    image: publicAsset('/images/services/service-pigment.jpg'),
    icon: 'droplets',
  },
  {
    id: 'acabamento',
    name: 'Acabamento',
    description: 'Contorno na navalha e detalhes finais para o corte durar mais.',
    price: null,
    durationMin: 15,
    image: publicAsset('/images/services/service-finish.jpg'),
    icon: 'sparkles',
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    description: 'Limpeza e desenho discreto, mantendo o aspecto natural.',
    price: null,
    durationMin: 15,
    image: publicAsset('/images/services/service-brow.jpg'),
    icon: 'eye',
  },
];
