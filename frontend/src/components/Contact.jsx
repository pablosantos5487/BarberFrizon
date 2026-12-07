import { useState } from 'react';
import { Clock, Instagram, Loader2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { api } from '../services/api';
import { getFullAddress, site } from '../data/site';
import { formatPhone, onlyDigits } from '../utils/format';
import { buildWhatsAppUrl, GREETING_MESSAGE } from '../utils/whatsapp';
import Button from './Button';
import RevealText from './RevealText';

function InfoRow({ icon: Icon, label, value, href, external }) {
  const content = value ? (
    <span className="text-white/85">{value}</span>
  ) : (
    <span className="italic text-white/40">A informar</span>
  );

  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold">
        <Icon size={18} strokeWidth={1.4} aria-hidden="true" />
      </span>
      <div className="pt-0.5">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50">{label}</p>
        <p className="mt-1 leading-snug">
          {value && href ? (
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="underline-offset-4 transition-colors hover:text-gold-light hover:underline"
            >
              {content}
            </a>
          ) : (
            content
          )}
        </p>
      </div>
    </li>
  );
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (field) => (e) => {
    const value = field === 'phone' ? formatPhone(e.target.value) : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Informe seu nome.';
    const digits = onlyDigits(values.phone);
    if (digits.length < 10 || digits.length > 11) found.phone = 'Informe um telefone com DDD.';
    if (values.message.trim().length < 5) found.message = 'Escreva uma mensagem.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      await api.sendContact({
        name: values.name.trim(),
        phone: digits,
        message: values.message.trim(),
      });
      setStatus('sent');
      setValues({ name: '', phone: '', message: '' });
    } catch (err) {
      if (err.status === 422 && err.details?.length) {
        const mapped = {};
        err.details.forEach((d) => {
          mapped[d.field] = d.message;
        });
        setErrors(mapped);
        setStatus('idle');
      } else {
        setStatus('error');
      }
    }
  };

  const inputClass =
    'w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="Enviar mensagem">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">Seu nome</label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Seu nome"
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            className={inputClass}
          />
          {errors.name && <p role="alert" className="mt-1.5 text-sm text-[#ff9b8a]">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="sr-only">Telefone</label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Telefone com DDD"
            value={values.phone}
            onChange={set('phone')}
            aria-invalid={!!errors.phone}
            className={inputClass}
          />
          {errors.phone && <p role="alert" className="mt-1.5 text-sm text-[#ff9b8a]">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="sr-only">Mensagem</label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="Como podemos ajudar?"
          value={values.message}
          onChange={set('message')}
          aria-invalid={!!errors.message}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p role="alert" className="mt-1.5 text-sm text-[#ff9b8a]">{errors.message}</p>}
      </div>

      {status === 'sent' && (
        <p role="status" className="text-sm text-gold-light">
          Mensagem enviada. Obrigado pelo contato!
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm text-[#ffb9ac]">
          Não conseguimos enviar agora. Tente pelo WhatsApp.
        </p>
      )}

      <Button type="submit" variant="ghost" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Enviando
          </span>
        ) : (
          'Enviar mensagem'
        )}
      </Button>
    </form>
  );
}

export default function Contact() {
  const address = getFullAddress();
  const { phoneDisplay, phoneHref } = site.contact;
  const { instagram } = site.social;
  const mapSrc = address
    ? `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
    : null;

  return (
    <section id="contato" className="relative bg-ink-soft py-24 lg:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <RevealText
            lines={['Venha nos conhecer.']}
            className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.08] text-white"
          />
          <p className="mt-5 text-base leading-relaxed text-white/65">
            Estamos prontos para receber você com respeito, do primeiro contato até o último detalhe.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ul className="space-y-7">
              <InfoRow
                icon={MapPin}
                label="Endereço"
                value={address}
                href={address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : undefined}
                external
              />
              <InfoRow
                icon={Phone}
                label="Telefone"
                value={phoneDisplay}
                href={phoneHref ? `tel:${phoneHref}` : undefined}
              />
              <InfoRow
                icon={MessageCircle}
                label="WhatsApp"
                value={site.whatsappNumber ? formatPhone(site.whatsappNumber.replace(/^55/, '')) : 'Chamar no WhatsApp'}
                href={buildWhatsAppUrl(GREETING_MESSAGE)}
                external
              />
              <InfoRow
                icon={Instagram}
                label="Instagram"
                value={instagram.handle}
                href={instagram.url || undefined}
                external
              />
            </ul>

            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3 text-gold">
                <Clock size={18} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="font-display text-xl text-white">Horário de funcionamento</h3>
              </div>
              <dl className="mt-5 space-y-3 text-white/80">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6 border-b border-white/[0.07] pb-3">
                    <dt>{h.days}</dt>
                    <dd className={h.time ? '' : 'italic text-white/40'}>{h.time || 'A definir'}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-gold/20 bg-ink">
              {mapSrc ? (
                <iframe
                  title="Mapa com a localização da Frizon Barber"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <MapPin className="text-gold/70" size={30} strokeWidth={1.25} aria-hidden="true" />
                  <p className="max-w-xs text-sm leading-relaxed text-white/55">
                    O mapa aparece aqui assim que o endereço for informado em src/data/site.js.
                  </p>
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-5 font-display text-2xl text-white">Prefere mandar uma mensagem?</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
