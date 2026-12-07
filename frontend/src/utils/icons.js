import {
  Armchair,
  Brush,
  Crown,
  Droplets,
  Eye,
  Gem,
  HeartHandshake,
  Layers,
  Scissors,
  Sparkles,
} from 'lucide-react';

const iconMap = {
  scissors: Scissors,
  layers: Layers,
  brush: Brush,
  crown: Crown,
  droplets: Droplets,
  sparkles: Sparkles,
  eye: Eye,
  gem: Gem,
  armchair: Armchair,
  handshake: HeartHandshake,
};

export function getIcon(key) {
  return iconMap[key] || Scissors;
}
