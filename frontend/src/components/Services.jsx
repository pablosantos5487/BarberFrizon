import { motion } from 'framer-motion';
import { Clock, MessageCircle } from 'lucide-react';
import { useCatalog } from '../hooks/CatalogContext';
import { getIcon } from '../utils/icons';
import { formatDuration, formatPrice } from '../utils/format';
import { selectServiceAndScroll } from '../utils/events';
import { buildWhatsAppUrl, GREETING_MESSAGE } from '../utils/whatsapp';
import { riseIn, staggerParent, viewportOnce } from '../animations/variants';
import RevealText from './RevealText';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';
import Ornament from './Ornament';

function ServiceCard({ service }) {
  const Icon = getIcon(service.icon);
  const duration = formatDuration(service.durationMin);

  return (
    <motion.li variants={riseIn} className="[perspective:1000px]">
      <TiltCard className="group flex h-full flex-col overflow-hidden rounded-sm bg-ink shadow-deep">
        <div className="relative aspect-[4/5] overflow-hidden">
          <div className="h-full w-full transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.07]">
            <SmartImage
              src={service.image}
              alt={`${service.name} na Frizon Barber`}
              label={service.name}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-ink/80 text-gold backdrop-blur">
            <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 pt-4">
          <h3 className="font-display text-[1.45rem] font-medium leading-tight text-white">
            {service.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">{service.description}</p>

          <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
            <div>
              <p className="font-display text-lg text-gold-light">{formatPrice(service.price)}</p>
              {duration && (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/55">
                  <Clock size={12} aria-hidden="true" />
                  {duration}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => selectServiceAndScroll(service.id)}
              aria-label={`Agendar ${service.name}`}
              className="rounded-sm border border-gold/50 px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-gold-light transition-colors duration-300 hover:bg-gold hover:text-ink"
            >
              Agendar
            </button>
          </div>
        </div>
      </TiltCard>
    </motion.li>
  );
}

export default function Services() {
  const { services } = useCatalog();

  return (
    <section id="servicos" className="relative bg-ivory py-24 text-ink lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Ornament className="mx-auto mb-8 text-gold-deep" />
          <RevealText
            lines={['Cada serviço,', 'feito com respeito.']}
            className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.08]"
          />
          <p className="mt-6 text-base leading-relaxed text-ink/70">
            Escolha o serviço, toque em agendar e a gente cuida do resto. Valores e tempos são
            confirmados no atendimento.
          </p>
        </div>

        <motion.ul
          variants={staggerParent(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}

          <motion.li variants={riseIn}>
            <a
              href={buildWhatsAppUrl(GREETING_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[22rem] flex-col justify-between rounded-sm border border-ink/15 p-7 transition-colors duration-500 hover:border-gold-deep hover:bg-white"
            >
              <MessageCircle className="text-gold-deep" size={28} strokeWidth={1.3} aria-hidden="true" />
              <div>
                <h3 className="font-display text-[1.6rem] font-medium leading-tight">
                  Não achou o que procura?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  Conte pelo WhatsApp o que você precisa e a gente indica o melhor caminho.
                </p>
                <span className="mt-6 inline-block text-[0.74rem] font-medium uppercase tracking-[0.16em] text-gold-deep underline-offset-8 group-hover:underline">
                  Falar com a Frizon
                </span>
              </div>
            </a>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
