// Catálogo editável. Os ids devem ser os mesmos de frontend/src/data/services.js.
// price: null => "Sob consulta". durationMin: valores de exemplo (placeholders).
export const services = [
  { id: 'corte-masculino', name: 'Corte masculino', description: 'Tesoura ou máquina, pensado no seu rosto e no seu estilo.', price: null, durationMin: 30 },
  { id: 'corte-degrade', name: 'Corte degradê', description: 'Transições limpas e bem definidas, do baixo ao alto.', price: null, durationMin: 40 },
  { id: 'barba', name: 'Barba', description: 'Alinhamento, contorno e cuidado para uma barba sempre em ordem.', price: null, durationMin: 30 },
  { id: 'corte-barba', name: 'Corte + barba', description: 'O atendimento completo: cabelo e barba na mesma cadeira.', price: null, durationMin: 60 },
  { id: 'pigmentacao', name: 'Pigmentação', description: 'Cobertura natural de falhas e fios brancos, realçando o desenho.', price: null, durationMin: 45 },
  { id: 'acabamento', name: 'Acabamento', description: 'Contorno na navalha e detalhes finais para o corte durar mais.', price: null, durationMin: 15 },
  { id: 'sobrancelha', name: 'Sobrancelha', description: 'Limpeza e desenho discreto, mantendo o aspecto natural.', price: null, durationMin: 15 },
];

// Profissionais: adicione quando forem definidos. Ex.: { id: 'nome', name: 'Nome do barbeiro' }
export const professionals = [];

// Depoimentos reais ainda não existem: a lista fica vazia (sem dados inventados).
export const testimonials = [];
