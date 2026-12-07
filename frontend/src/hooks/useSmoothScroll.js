import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsap';
import { setLenis } from '../utils/scroll';

// Rolagem suave (Lenis) sincronizada com o ScrollTrigger.
// Desligada para quem pede movimento reduzido. Em telas de toque o Lenis
// mantém a rolagem nativa, que é a mais confortável no celular.
export function useSmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenis(lenis);

    const onTick = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Recalcula as posições quando fontes e imagens terminam de carregar.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduce]);
}
