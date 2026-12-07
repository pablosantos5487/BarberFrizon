import { useLayoutEffect } from 'react';
import { gsap } from './gsap';

/**
 * Executa animações GSAP dentro de um escopo e limpa tudo ao desmontar.
 *
 * `setup` recebe { motion, desktop }:
 *  - motion: usuário NÃO pediu movimento reduzido
 *  - desktop: tela >= 1024px (animações mais pesadas só aqui)
 *
 * Regra do projeto: estados "escondidos" (opacity 0, deslocamentos) são criados
 * apenas aqui dentro, nunca no CSS. Assim, com movimento reduzido ou sem JS de
 * animação, todo o conteúdo continua visível.
 */
export function useGsap(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(scopeRef.current || undefined);

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1024px)',
      },
      (context) => {
        const { motion, desktop } = context.conditions;
        if (!motion) return undefined;
        return setup({ motion, desktop });
      }
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
