import { scrollToId } from '../utils/scroll';

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-4 text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-all duration-500 ease-smooth';

const variants = {
  primary: 'bg-gold text-ink hover:bg-gold-light hover:shadow-gold',
  ghost: 'border border-white/25 text-white hover:border-gold hover:text-gold-light',
  dark: 'bg-ink text-white hover:bg-gold hover:text-ink',
  outlineDark: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white',
};

/**
 * Botão/link único do projeto.
 * - href="#secao"  → rola suavemente até a seção
 * - href="https…"  → link (use external para abrir em nova aba)
 * - sem href       → <button>
 */
export default function Button({
  variant = 'primary',
  href,
  onClick,
  icon: Icon,
  external = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          size={16}
          aria-hidden="true"
          className="transition-transform duration-500 ease-smooth group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href && href.startsWith('#')) {
    return (
      <a
        href={href}
        className={classes}
        onClick={(e) => {
          e.preventDefault();
          scrollToId(href.slice(1));
          onClick?.(e);
        }}
        {...rest}
      >
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
