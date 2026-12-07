import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';
import { buildWhatsAppUrl, GREETING_MESSAGE } from '../utils/whatsapp';
import { EASE } from '../animations/variants';

// Botão flutuante: aparece depois que a pessoa começa a rolar.
export default function WhatsAppButton() {
  const visible = useScrolled(420);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl(GREETING_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.5, ease: EASE }}
          whileHover={{ scale: 1.06 }}
          className="fixed bottom-5 right-5 z-[55] flex items-center gap-3 rounded-full bg-gold px-5 py-4 text-ink shadow-gold transition-colors hover:bg-gold-light sm:bottom-8 sm:right-8"
        >
          <MessageCircle size={22} aria-hidden="true" />
          <span className="hidden text-[0.74rem] font-semibold uppercase tracking-[0.14em] sm:inline">
            Agendar no WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
