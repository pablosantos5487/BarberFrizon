import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Menu, X } from 'lucide-react';
import { site } from '../data/site';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';
import { lockScroll, scrollToId } from '../utils/scroll';
import { buildWhatsAppUrl, GREETING_MESSAGE } from '../utils/whatsapp';
import { EASE } from '../animations/variants';
import Logo from './Logo';
import Button from './Button';

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(site.nav.map((item) => item.id));

  // Menu aberto trava a rolagem; Esc fecha.
  useEffect(() => {
    lockScroll(open);
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [open]);

  const goTo = (id) => {
    setOpen(false);
    // espera a rolagem ser destravada antes de navegar
    setTimeout(() => scrollToId(id), 150);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color,backdrop-filter] duration-500 ease-smooth ${
          scrolled && !open
            ? 'border-b border-white/[0.07] bg-ink/75 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo asLink size={48} />

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {site.nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(item.id);
                      }}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative py-2 text-[0.78rem] uppercase tracking-[0.14em] transition-colors duration-300 ${
                        isActive ? 'text-gold-light' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-smooth ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button href="#agendar" className="hidden !px-6 !py-3.5 sm:inline-flex">
              Agendar horário
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold-light lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 lg:hidden"
          >
            <ul className="space-y-1">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(item.id);
                    }}
                    className={`block border-b border-white/10 py-4 font-display text-[2rem] leading-none ${
                      active === item.id ? 'text-gold-light' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
              className="space-y-3"
            >
              <Button href="#agendar" onClick={() => setOpen(false)} className="w-full">
                Agendar horário
              </Button>
              <Button
                variant="ghost"
                href={buildWhatsAppUrl(GREETING_MESSAGE)}
                external
                icon={MessageCircle}
                className="w-full"
              >
                Chamar no WhatsApp
              </Button>
              <p className="pt-3 text-center font-display text-lg italic text-gold-light">
                {site.brand.slogan}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
