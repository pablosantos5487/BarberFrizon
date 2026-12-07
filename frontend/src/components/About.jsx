import { useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../animations/useGsap';
import { site } from '../data/site';
import { publicAsset } from '../utils/publicAsset';
import Button from './Button';
import Ornament from './Ornament';
import RevealText from './RevealText';
import SmartImage from './SmartImage';

export default function About() {
  const ref = useRef(null);

  useGsap(
    ref,
    ({ desktop }) => {
      // A foto principal é revelada por uma máscara e entra levemente girada em 3D.
      gsap.fromTo(
        '[data-about-mask]',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: '[data-about-main]', start: 'top 78%', once: true },
        }
      );
      gsap.from('[data-about-text]', {
        autoAlpha: 0,
        y: 28,
        duration: 1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-about-copy]', start: 'top 78%', once: true },
      });

      if (desktop) {
        gsap.fromTo(
          '[data-about-main]',
          { rotateY: -9, transformPerspective: 1400, transformOrigin: 'left center' },
          {
            rotateY: 0,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'top 20%', scrub: true },
          }
        );
        // Duas camadas andando em velocidades diferentes criam profundidade.
        gsap.to('[data-about-detail]', {
          yPercent: -22,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-about-frame]', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    },
    []
  );

  return (
    <section id="sobre" ref={ref} className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Composição de imagens */}
        <div className="relative lg:col-span-6">
          <div
            data-about-frame
            className="absolute -left-4 -top-4 hidden h-[88%] w-[78%] border border-gold/40 sm:block"
            aria-hidden="true"
          />
          <div data-about-main className="relative w-[88%] sm:w-[82%]">
            <div data-about-mask className="aspect-[4/5] overflow-hidden bg-ink-soft shadow-deep">
              <SmartImage
                src={publicAsset('/images/barbershop/about-frizon.jpg')}
                alt="Ambiente da Frizon Barber"
                label="Sobre"
              />
            </div>
          </div>
          <div
            data-about-detail
            className="absolute -bottom-10 right-0 w-[46%] border-[6px] border-ink shadow-deep sm:-bottom-14"
          >
            <div className="aspect-square overflow-hidden bg-ink-soft">
              <SmartImage
                src={publicAsset('/images/barbershop/about-detail.jpg')}
                alt="Detalhe da cadeira e das ferramentas da barbearia"
                label="Detalhe"
              />
            </div>
          </div>
        </div>

        {/* Texto */}
        <div data-about-copy className="lg:col-span-6 lg:pl-8">
          <RevealText
            lines={['MAIS QUE UMA BARBEARIA.', 'UM LUGAR DE PROPÓSITO.']}
            className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.08] text-white"
          />

          <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.75] text-white/70">
            <p data-about-text>
              A Frizon Barber nasceu com o propósito de oferecer mais do que serviços de barbearia.
              Acreditamos que cada pessoa merece ser recebida com respeito, dedicação e excelência.
            </p>
            <p data-about-text>
              Nossa essência está fundamentada em valores, princípios e na busca constante por
              oferecer uma experiência de qualidade.
            </p>
          </div>

          <div data-about-text className="mt-10 flex flex-col items-start gap-8">
            <Ornament className="text-gold" />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href="#essencia" variant="ghost">
                Conhecer nossa essência
              </Button>
              <span className="font-display text-lg italic text-gold-light">{site.brand.slogan}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
