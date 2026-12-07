import { Instagram, MessageCircle } from 'lucide-react';
import { getFullAddress, site } from '../data/site';
import { useCatalog } from '../hooks/CatalogContext';
import { selectServiceAndScroll } from '../utils/events';
import { scrollToId } from '../utils/scroll';
import { buildWhatsAppUrl, GREETING_MESSAGE } from '../utils/whatsapp';
import Logo from './Logo';
import Ornament from './Ornament';

const linkClass = 'text-white/65 underline-offset-4 transition-colors hover:text-gold-light hover:underline';

export default function Footer() {
  const { services } = useCatalog();
  const address = getFullAddress();
  const { phoneDisplay, phoneHref } = site.contact;
  const { instagram } = site.social;

  return (
    <footer className="bg-ink pt-20 text-white">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size={64} />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{site.brand.description}</p>
            <div className="mt-6 flex gap-3">
              {instagram.url && (
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Frizon Barber"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Instagram size={18} aria-hidden="true" />
                </a>
              )}
              <a
                href={buildWhatsAppUrl(GREETING_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chamar a Frizon Barber no WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold-light"
              >
                <MessageCircle size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
            <h3 className="font-display text-lg text-gold-light">Navegação</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(item.id);
                    }}
                    className={linkClass}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#agendar"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId('agendar');
                  }}
                  className={linkClass}
                >
                  Agendar horário
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-gold-light">Serviços</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => selectServiceAndScroll(s.id)} className={`${linkClass} text-left`}>
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-gold-light">Contato</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>{address || <span className="italic text-white/40">Endereço a informar</span>}</li>
              <li>
                {phoneDisplay ? (
                  <a href={phoneHref ? `tel:${phoneHref}` : undefined} className={linkClass}>
                    {phoneDisplay}
                  </a>
                ) : (
                  <span className="italic text-white/40">Telefone a informar</span>
                )}
              </li>
              {instagram.handle && <li>{instagram.handle}</li>}
            </ul>
            <h3 className="mt-8 font-display text-lg text-gold-light">Horários</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/65">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className={h.time ? '' : 'italic text-white/40'}>{h.time || 'A definir'}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 py-10 text-center">
          <Ornament className="text-gold/70" />
          <p className="text-xs font-medium tracking-crown text-gold-light sm:text-sm">{site.brand.closing}</p>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {site.brand.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
