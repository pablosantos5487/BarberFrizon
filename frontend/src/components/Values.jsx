import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from '../animations/gsap';
import { useGsap } from '../animations/useGsap';
import { essence } from '../data/values';
import Ornament from './Ornament';

// Tamanho da palavra gigante: proporcional ao número de letras para nunca estourar a tela.
function wordSizeVars(word) {
  const n = word.length;
  const mobile = Math.min(17, 86 / (n * 0.6));
  const desktop = Math.min(15, 50 / (n * 0.6));
  return {
    '--ess-m': `min(${mobile.toFixed(2)}vw, 26vh)`,
    '--ess-d': `min(${desktop.toFixed(2)}vw, 30vh)`,
  };
}

// Versão sem movimento: tudo visível, sem pin nem cortina (prefers-reduced-motion).
function StaticEssence() {
  return (
    <section id="essencia" className="bg-ivory py-24 text-ink lg:py-32">
      <div className="container-x">
        <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.06]">
          {essence.title}
        </h2>
        <ul className="mt-16 grid gap-10 sm:grid-cols-2">
          {essence.pillars.map((p) => (
            <li key={p.id} className="border-t border-ink/20 pt-6">
              <h3 className="font-display text-4xl font-medium">{p.title}</h3>
              <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink/75">{p.text}</p>
            </li>
          ))}
        </ul>
        <figure className="mt-20 bg-ink px-8 py-16 text-center text-white sm:px-16">
          <blockquote className="mx-auto max-w-3xl font-display text-[clamp(1.6rem,3.4vw,2.8rem)] italic leading-snug">
            “{essence.verse.text}”
          </blockquote>
          <figcaption className="mt-6 text-sm tracking-[0.2em] text-gold">
            {essence.verse.reference}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/**
 * NOSSA ESSÊNCIA — o momento de assinatura do site.
 *
 * A seção fica fixa (pin) enquanto a rolagem conduz uma sequência:
 *  1. a tela escura da Sobre continua e a frase "Nossa essência" surge;
 *  2. um corte diagonal, como o fio de uma navalha com borda dourada, sobe e revela o fundo claro;
 *  3. os quatro pilares trocam um a um, em tamanho gigante;
 *  4. a fenda se abre e mostra o versículo em fundo escuro.
 */
export default function Values() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useGsap(
    ref,
    ({ desktop }) => {
      const root = ref.current;
      if (!root) return undefined;

      const pillars = gsap.utils.toArray('[data-pillar]', root);
      const items = gsap.utils.toArray('[data-ess-item]', root);

      // Estados iniciais (só existem aqui, nunca no CSS)
      gsap.set(pillars, { autoAlpha: 0, y: 70 });
      gsap.set('[data-ess-side]', { autoAlpha: 0, y: 24 });
      gsap.set(items, { opacity: 0.35 });
      gsap.set('[data-curtain-intro]', { autoAlpha: 0, y: 20 });
      gsap.set('[data-verse]', { clipPath: 'inset(50% 0% 50% 0%)' });
      gsap.set('[data-verse-content]', { autoAlpha: 0, y: 30 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * (desktop ? 5 : 4.2)}`,
          pin: '[data-ess-stage]',
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1) A cortina escura continua a seção anterior e apresenta a frase
      tl.to('[data-curtain-intro]', { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
        .to('[data-curtain-intro]', { autoAlpha: 0, y: -20, duration: 0.7 }, 1.5);

      // 2) O corte de navalha: a cortina sobe em diagonal e deixa uma borda dourada
      tl.fromTo(
        '[data-curtain]',
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 112%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% -14%, 0% -2%)', duration: 2.6, ease: 'power3.inOut' },
        1.9
      ).fromTo(
        '[data-curtain-gold]',
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 101.4%, 0% 113.4%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% -12.6%, 0% -0.6%)', duration: 2.6, ease: 'power3.inOut' },
        1.9
      );
      tl.to('[data-ess-side]', { autoAlpha: 1, y: 0, duration: 0.9 }, 3.7);

      // 3) Os pilares, um de cada vez
      const START = 4.1;
      const STEP = 1.9;
      pillars.forEach((pillar, i) => {
        const at = START + i * STEP;
        tl.to(pillar, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, at);
        tl.to(items[i], { opacity: 1, duration: 0.4 }, at);
        if (i < pillars.length - 1) {
          tl.to(pillar, { autoAlpha: 0, y: -60, duration: 0.5, ease: 'power2.in' }, at + STEP - 0.55);
          tl.to(items[i], { opacity: 0.35, duration: 0.3 }, at + STEP - 0.55);
        }
      });

      // 4) A fenda se abre e revela o versículo
      const verseAt = START + pillars.length * STEP + 0.1;
      tl.to(
        '[data-verse]',
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
        verseAt
      ).to('[data-verse-content]', { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, verseAt + 0.8);
      tl.to({}, { duration: 1.2 }); // respiro final antes de soltar a seção

      return undefined;
    },
    [reduce]
  );

  if (reduce) return <StaticEssence />;

  return (
    <section id="essencia" ref={ref} className="relative bg-ivory text-ink">
      <div data-ess-stage className="relative h-[100svh] w-full overflow-hidden bg-ivory">
        {/* Fundo claro com um brilho dourado discreto */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 85% 10%, rgba(201,164,92,0.16), transparent 70%), radial-gradient(50% 50% at 0% 100%, rgba(201,164,92,0.10), transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Conteúdo */}
        <div className="container-x relative z-10 flex h-full flex-col gap-4 pb-8 pt-24 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-0">
          <div
            data-ess-side
            className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-5 lg:gap-10 lg:pl-8"
          >
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.7rem)] font-medium leading-[1.1]">
              {essence.title}
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-4" aria-label="Pilares">
              {essence.pillars.map((p) => (
                <li
                  key={p.id}
                  data-ess-item
                  className="flex items-center gap-3 text-sm uppercase tracking-[0.18em] lg:text-[0.8rem]"
                >
                  <span className="h-px w-6 bg-gold-deep lg:w-10" aria-hidden="true" />
                  {p.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative order-2 min-h-0 flex-1 lg:order-1 lg:col-span-7 lg:h-[62svh] lg:flex-none">
            {essence.pillars.map((p) => (
              <div
                key={p.id}
                data-pillar
                className="absolute inset-0 flex flex-col justify-center"
                style={wordSizeVars(p.title)}
              >
                <h3 className="whitespace-nowrap font-display text-[length:var(--ess-m)] font-medium leading-[0.9] tracking-tight lg:text-[length:var(--ess-d)]">
                  {p.title}
                </h3>
                <span className="my-5 h-px w-24 bg-gold-deep lg:my-7" aria-hidden="true" />
                <p className="max-w-md text-lg leading-relaxed text-ink/75 lg:text-xl">{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Versículo (abre como uma fenda) */}
        <div
          data-verse
          className="absolute inset-0 z-[15] grid place-items-center bg-ink px-6 text-center text-white"
        >
          <figure data-verse-content className="max-w-3xl">
            <Ornament className="mx-auto mb-10 text-gold" />
            <blockquote className="font-display text-[clamp(1.7rem,4vw,3.2rem)] italic leading-[1.25]">
              “{essence.verse.text}”
            </blockquote>
            <figcaption className="mt-8 text-sm tracking-[0.24em] text-gold">
              {essence.verse.reference}
            </figcaption>
          </figure>
        </div>

        {/* Cortina escura + borda dourada do "corte" */}
        <div data-curtain-gold className="absolute inset-0 z-20 bg-gold" aria-hidden="true" />
        <div data-curtain className="absolute inset-0 z-30 bg-ink" aria-hidden="true" />
        <div
          data-curtain-intro
          className="pointer-events-none absolute inset-0 z-40 grid place-items-center px-6 text-center"
          aria-hidden="true"
        >
          <div>
            <Ornament className="mx-auto mb-6 text-gold" />
            <p className="font-display text-[clamp(2rem,5vw,4rem)] italic text-gold-light">
              Nossa essência
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
