import { Fragment, useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../animations/useGsap';

/**
 * Título que aparece palavra por palavra, saindo de uma "máscara".
 * - lines: array de textos (ou { text, className }), uma linha de título cada
 * - immediate: anima ao carregar (hero). Sem isso, anima quando entra na tela.
 * Com movimento reduzido o texto simplesmente aparece pronto.
 */
export default function RevealText({
  as: Tag = 'h2',
  lines,
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.07,
}) {
  const ref = useRef(null);
  const items = lines.map((l) => (typeof l === 'string' ? { text: l } : l));
  const label = items.map((l) => l.text).join(' ');

  useGsap(
    ref,
    () => {
      const words = ref.current.querySelectorAll('[data-word]');
      gsap.from(words, {
        yPercent: 118,
        duration: 1.15,
        ease: 'power4.out',
        stagger,
        delay,
        ...(immediate
          ? {}
          : { scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } }),
      });
    },
    []
  );

  return (
    <Tag ref={ref} className={className} aria-label={label}>
      {items.map((line, i) => (
        <span key={i} className={`block ${line.className || ''}`} aria-hidden="true">
          {line.text.split(' ').map((word, j) => (
            <Fragment key={j}>
              <span className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom">
                <span data-word className="inline-block will-change-transform">
                  {word}
                </span>
              </span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
