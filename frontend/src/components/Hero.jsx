import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../animations/useGsap';
import { site } from '../data/site';
import { publicAsset } from '../utils/publicAsset';
import Button from './Button';
import RevealText from './RevealText';
import SmartImage from './SmartImage';

export default function Hero() {
  const ref = useRef(null);

  useGsap(
    ref,
    ({ desktop }) => {
      // Abertura: a foto "assenta" de um zoom, o texto sobe da máscara e a linha dourada se desenha.
      gsap.from('[data-hero-zoom]', { scale: 1.2, duration: 2.4, ease: 'power3.out' });
      gsap.from('[data-hero-kicker]', { autoAlpha: 0, y: 14, duration: 1, delay: 0.3, ease: 'power3.out' });
      gsap.from('[data-hero-fade]', {
        autoAlpha: 0,
        y: 26,
        duration: 1.1,
        stagger: 0.14,
        delay: 1.15,
        ease: 'power3.out',
      });
      gsap.from('[data-hero-line]', { scaleX: 0, duration: 1.8, delay: 1.2, ease: 'power3.inOut' });

      // Rolagem: a foto desce mais devagar que o texto (profundidade). Só em telas grandes.
      if (desktop) {
        gsap.to('[data-hero-parallax]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-hero-content]', {
          yPercent: -12,
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '75% top', scrub: true },
        });
      }
    },
    []
  );

  return (
    <section id="inicio" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
      {/* Foto (troque em public/images/hero/hero-barber.jpg) */}
      <div data-hero-parallax className="absolute inset-x-0 -bottom-[8%] -top-[8%] -z-10">
        <div data-hero-zoom className="h-full w-full">
          <SmartImage
            src={publicAsset('/images/hero/hero-barber.jpg')}
            alt="Homem recebendo um corte de cabelo em uma barbearia sofisticada"
            label="Hero"
            priority
            imgClassName="object-[68%_30%]"
          />
        </div>
      </div>

      {/* Luz e profundidade */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 50% at 80% 18%, rgba(228,194,122,0.20), transparent 70%)',
        }}
      />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-36 pt-36">
        <div data-hero-content className="max-w-4xl">
          <p
            data-hero-kicker
            className="mb-8 flex items-center gap-4 font-display text-lg italic text-gold-light sm:text-xl"
          >
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
            {site.brand.slogan}
          </p>

          <RevealText
            as="h1"
            immediate
            delay={0.5}
            className="font-display text-[clamp(2.6rem,7.4vw,6.4rem)] font-medium leading-[1.02] tracking-tight"
            lines={[
              { text: 'MAIS QUE UM CORTE.', className: 'text-white' },
              { text: 'UMA QUESTÃO DE IDENTIDADE.', className: 'text-gold-light' },
            ]}
          />

          <p
            data-hero-fade
            className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Estilo, personalidade e excelência em cada detalhe. Um ambiente onde respeito, confiança
            e propósito fazem parte da experiência.
          </p>

          <div data-hero-fade className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#agendar">Agendar meu horário</Button>
            <Button href="#servicos" variant="ghost">
              Conhecer nossos serviços
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-x pb-7">
          <div
            data-hero-line
            className="h-px origin-left bg-gradient-to-r from-gold via-gold/40 to-transparent"
          />
          <div data-hero-fade className="mt-5 flex items-center justify-between gap-6">
            <p className="text-[0.68rem] font-medium tracking-crown text-white/70 sm:text-[0.72rem]">
              {site.brand.closing}
            </p>
            <span className="hidden items-center gap-2 text-xs text-white/55 sm:flex">
              Role para conhecer
              <ChevronDown size={16} className="animate-bounce" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
