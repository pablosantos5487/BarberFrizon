// Variantes do Framer Motion reutilizáveis.
export const EASE = [0.22, 1, 0.36, 1];

export const staggerParent = (stagger = 0.09, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const riseIn = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' };
