import { site } from '../data/site';
import { publicAsset } from '../utils/publicAsset';
import { scrollToId } from '../utils/scroll';

// A logo oficial nunca é redesenhada: usamos o arquivo original, recortado em círculo.
export default function Logo({ size = 52, showWordmark = true, className = '', asLink = false }) {
  const content = (
    <>
      <img
        src={publicAsset('/images/logo/frizon-logo.png')}
        alt={`Logo ${site.brand.name}`}
        width={size}
        height={size}
        className="rounded-full ring-1 ring-gold/40"
        style={{ width: size, height: size }}
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] font-semibold tracking-[0.06em] text-gold-light">
            FRIZON
          </span>
          <span className="mt-1 text-[0.6rem] font-medium tracking-crown text-white/80">BARBER</span>
        </span>
      )}
    </>
  );

  if (asLink) {
    return (
      <a
        href="#inicio"
        aria-label={`${site.brand.name}: ir para o início`}
        onClick={(e) => {
          e.preventDefault();
          scrollToId('inicio');
        }}
        className={`flex items-center gap-3 ${className}`}
      >
        {content}
      </a>
    );
  }
  return <div className={`flex items-center gap-3 ${className}`}>{content}</div>;
}
