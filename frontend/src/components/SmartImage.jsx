import { useState } from 'react';
import { Scissors } from 'lucide-react';

/**
 * Imagem com espaço reservado elegante.
 * Se o arquivo ainda não existir em public/images, mostra um painel escuro com
 * brilho dourado, no lugar de um ícone quebrado. Para trocar, basta colocar a
 * foto com o mesmo nome na pasta (veja public/images/README.md).
 * O nome do arquivo esperado só aparece em desenvolvimento.
 */
export default function SmartImage({
  src,
  alt,
  label,
  priority = false,
  className = '',
  imgClassName = '',
  ...rest
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0d0d0d] ${className}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 70% 15%, rgba(201,164,92,0.22) 0%, rgba(201,164,92,0.05) 40%, transparent 70%), linear-gradient(160deg, #1b1b1b 0%, #0a0a0a 70%)',
          }}
        />
        <div className="relative flex flex-col items-center gap-3 px-4 text-center">
          <Scissors className="text-gold/60" size={28} strokeWidth={1.25} aria-hidden="true" />
          {import.meta.env.DEV && (
            <span className="max-w-[14rem] text-[0.7rem] leading-snug text-steel/80">
              {label ? `${label} · ` : ''}
              {src.split('/').pop()}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${imgClassName} ${className}`}
      {...rest}
    />
  );
}
