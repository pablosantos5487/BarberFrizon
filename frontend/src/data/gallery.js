// Grid assimétrico de 4 colunas (desktop). As classes definem o espaço de cada foto.
// Para trocar uma foto, substitua o arquivo em public/images/gallery/ mantendo o nome.
import { publicAsset } from '../utils/publicAsset';

export const galleryItems = [
  {
    id: 'fade',
    src: publicAsset('/images/gallery/gallery-fade.jpg'),
    alt: 'Degradê bem definido',
    caption: 'Degradê',
    className: 'col-span-2 row-span-2 md:col-span-2 md:row-span-3',
    speed: 10,
  },
  {
    id: 'cut',
    src: publicAsset('/images/gallery/gallery-cut.jpg'),
    alt: 'Corte masculino moderno',
    caption: 'Cortes',
    className: 'row-span-2 md:col-span-1 md:row-span-2',
    speed: -8,
  },
  {
    id: 'beard',
    src: publicAsset('/images/gallery/gallery-beard.jpg'),
    alt: 'Barba alinhada',
    caption: 'Barbas',
    className: 'row-span-2 md:col-span-1 md:row-span-3',
    speed: 12,
  },
  {
    id: 'finish',
    src: publicAsset('/images/gallery/gallery-finish.jpg'),
    alt: 'Detalhe do acabamento na navalha',
    caption: 'Acabamento',
    className: 'row-span-1 md:col-span-1 md:row-span-1',
    speed: -6,
  },
  {
    id: 'tools',
    src: publicAsset('/images/gallery/gallery-tools.jpg'),
    alt: 'Ferramentas profissionais de barbeiro',
    caption: 'Ferramentas',
    className: 'row-span-2 md:col-span-1 md:row-span-2',
    speed: 8,
  },
  {
    id: 'barbershop',
    src: publicAsset('/images/gallery/gallery-barbershop.jpg'),
    alt: 'Ambiente da barbearia',
    caption: 'O ambiente',
    className: 'col-span-2 row-span-2 md:col-span-2 md:row-span-2',
    speed: -10,
  },
  {
    id: 'chair',
    src: publicAsset('/images/gallery/gallery-chair.jpg'),
    alt: 'Cadeira de barbeiro e espelho',
    caption: 'A cadeira',
    className: 'row-span-2 md:col-span-1 md:row-span-2',
    speed: 6,
  },
];
