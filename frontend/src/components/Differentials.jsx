import { motion } from 'framer-motion';
import { differentials } from '../data/values';
import { getIcon } from '../utils/icons';
import { riseIn, staggerParent, viewportOnce } from '../animations/variants';

export default function Differentials() {
  return (
    <section aria-label="Diferenciais da Frizon Barber" className="border-y border-gold/15 bg-ink-soft">
      <div className="container-x py-14 lg:py-16">
        <motion.ul
          variants={staggerParent(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gold/15"
        >
          {differentials.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.li
                key={item.id}
                variants={riseIn}
                className="flex gap-5 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
                  <Icon size={20} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium leading-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
