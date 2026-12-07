import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../animations/useGsap';
import { EASE } from '../animations/variants';
import { galleryItems } from '../data/gallery';
import { lockScroll } from '../utils/scroll';
import RevealText from './RevealText';
import SmartImage from './SmartImage';

function Lightbox({ index, onClose, onStep }) {
  const item = galleryItems[index];
  const closeRef = useRef(null);

  useEffect(() => {
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Imagem ampliada: ${item.alt}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Fechar imagem"
        className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold-light sm:right-8 sm:top-8"
      >
        <X size={20} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Imagem anterior"
        className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold-light sm:left-8"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Próxima imagem"
        className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold-light sm:right-8"
      >
        <ChevronRight size={22} />
      </button>

      <motion.figure
        layoutId={`gal-${item.id}`}
        transition={{ duration: 0.6, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full w-full max-w-4xl flex-col"
      >
        <div className="aspect-[4/5] max-h-[78vh] w-full overflow-hidden bg-ink-soft sm:aspect-[5/4]">
          <SmartImage src={item.src} alt={item.alt} label={item.caption} priority />
        </div>
        <figcaption className="mt-4 text-center font-display text-lg italic text-gold-light">
          {item.caption}
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useGsap(
    ref,
    ({ desktop }) => {
      if (!desktop) return;
      // Cada foto desliza dentro da própria moldura em velocidade diferente (profundidade sem mexer no grid).
      gsap.utils.toArray('[data-gal-img]', ref.current).forEach((el) => {
        const raw = Number(el.dataset.speed) || 8;
        const s = Math.max(-9, Math.min(9, raw));
        gsap.fromTo(
          el,
          { yPercent: -s },
          {
            yPercent: s,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    },
    []
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + galleryItems.length) % galleryItems.length)),
    []
  );

  return (
    <section id="galeria" ref={ref} className="relative bg-ink py-24 lg:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <RevealText
            lines={['Cortes, barbas e o lugar', 'onde tudo acontece.']}
            className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.08] text-white"
          />
          <p className="mt-6 text-base leading-relaxed text-white/65">
            Degradês, barbas alinhadas, acabamentos e o ambiente da Frizon. Toque em uma imagem para
            ampliar.
          </p>
        </div>

        <ul className="mt-14 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4">
          {galleryItems.map((item, i) => (
            <li key={item.id} className={item.className}>
              <motion.button
                type="button"
                layoutId={`gal-${item.id}`}
                onClick={() => setOpenIndex(i)}
                aria-label={`Ampliar: ${item.alt}`}
                className="group relative block h-full w-full overflow-hidden bg-ink-soft"
                transition={{ duration: 0.6, ease: EASE }}
              >
                <div
                  data-gal-img
                  data-speed={item.speed}
                  className="absolute inset-x-0 -top-[15%] h-[130%] transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.06]"
                >
                  <SmartImage src={item.src} alt={item.alt} label={item.caption} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute bottom-3 left-4 font-display text-lg italic text-gold-light opacity-0 transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-y-2">
                  {item.caption}
                </span>
              </motion.button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {openIndex !== null && <Lightbox index={openIndex} onClose={close} onStep={step} />}
      </AnimatePresence>
    </section>
  );
}
