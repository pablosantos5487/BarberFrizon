import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registro único dos plugins. Importe sempre daqui, nunca direto do pacote.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
