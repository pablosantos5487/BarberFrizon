import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import RevealText from './RevealText';

function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(!photo);
  const initial = (name || '?').trim().charAt(0).toUpperCase();

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink font-display text-xl text-gold-light"
      >
        {initial}
      </span>
    );
  }
  return (
    <img
      src={photo}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-14 w-14 shrink-0 rounded-full object-cover"
    />
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-card]');
    const width = card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
    track.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  const arrowClass =
    'grid h-12 w-12 place-items-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white';

  return (
    <section id="depoimentos" className="bg-ivory py-24 text-ink lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <RevealText
              lines={['Quem passa pela cadeira', 'conta como foi.']}
              className="font-display text-[clamp(2rem,4.2vw,3.3rem)] font-medium leading-[1.08]"
            />
          </div>
          <div className={`flex gap-3 ${testimonials.length > 3 ? '' : 'lg:hidden'}`}>
            <button type="button" onClick={() => scrollByCard(-1)} aria-label="Depoimento anterior" className={arrowClass}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} aria-label="Próximo depoimento" className={arrowClass}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          aria-label="Depoimentos de clientes"
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <li
              key={t.id}
              data-card
              className="relative flex w-[88%] shrink-0 snap-start flex-col rounded-sm border border-ink/10 bg-white p-7 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <Quote className="text-gold-deep" size={28} strokeWidth={1.3} aria-hidden="true" />

              <div
                className="mt-5 flex gap-1 text-gold-deep"
                role="img"
                aria-label={`Avaliação ${t.rating} de 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    aria-hidden="true"
                    className={i < t.rating ? 'fill-current' : 'opacity-25'}
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-base leading-relaxed text-ink/80">{t.text}</p>

              <div className="mt-7 flex items-center gap-4 border-t border-ink/10 pt-5">
                <Avatar name={t.name} photo={t.photo} />
                <div>
                  <p className="font-display text-lg font-medium leading-tight">{t.name}</p>
                  {t.placeholder && (
                    <p className="mt-1 inline-block rounded-sm bg-gold/20 px-2 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                      Exemplo
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
