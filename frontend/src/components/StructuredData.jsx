import { useEffect } from 'react';
import { site } from '../data/site';

// Dados estruturados (schema.org) de negócio local, montados a partir de data/site.js.
// Só inclui o que realmente foi preenchido: nada é inventado.
export default function StructuredData() {
  useEffect(() => {
    const { address, phoneHref } = site.contact;
    const data = {
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      name: site.brand.name,
      slogan: site.brand.slogan,
      description: site.brand.description,
      image: site.url ? `${site.url}/images/logo/frizon-logo.png` : undefined,
      url: site.url || undefined,
      telephone: phoneHref || undefined,
      sameAs: site.social.instagram.url ? [site.social.instagram.url] : undefined,
      address:
        address.street || address.city
          ? {
              '@type': 'PostalAddress',
              streetAddress: address.street || undefined,
              addressLocality: address.city || undefined,
              addressRegion: address.state || undefined,
              postalCode: address.zip || undefined,
              addressCountry: 'BR',
            }
          : undefined,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    script.dataset.frizon = 'local-business';
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return null;
}
