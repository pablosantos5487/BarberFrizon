import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { api } from '../services/api';
import { useCatalog } from '../hooks/CatalogContext';
import { SELECT_SERVICE_EVENT } from '../utils/events';
import { formatPhone, onlyDigits, todayISO } from '../utils/format';
import { buildBookingMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { riseIn, staggerParent, viewportOnce } from '../animations/variants';
import Button from './Button';
import RevealText from './RevealText';

const EMPTY = { serviceId: '', professionalId: '', date: '', time: '', name: '', phone: '' };

const inputClass =
  'w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold [color-scheme:dark]';

function validate(values) {
  const errors = {};
  if (!values.serviceId) errors.serviceId = 'Escolha um serviço.';
  if (!values.date) errors.date = 'Escolha uma data.';
  else if (values.date < todayISO()) errors.date = 'Escolha uma data a partir de hoje.';
  if (!values.time) errors.time = 'Informe o horário desejado.';
  if (values.name.trim().length < 2) errors.name = 'Informe seu nome.';
  const digits = onlyDigits(values.phone);
  if (digits.length < 10 || digits.length > 11) errors.phone = 'Informe um telefone com DDD.';
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-white/60">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#ff9b8a]">
          {error}
        </p>
      )}
    </div>
  );
}

const steps = [
  'Você envia o pedido com serviço, data e horário desejados.',
  'A equipe confirma a disponibilidade com você.',
  'Você chega no horário combinado e é recebido com respeito.',
];

export default function Booking() {
  const { services, professionals } = useCatalog();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [result, setResult] = useState(null);

  const today = useMemo(() => todayISO(), []);
  const service = services.find((s) => s.id === values.serviceId);
  const professional = professionals.find((p) => p.id === values.professionalId);

  // Os cards de serviço pré-selecionam o serviço aqui.
  useEffect(() => {
    const onSelect = (e) => {
      setValues((v) => ({ ...v, serviceId: e.detail }));
      setErrors((err) => ({ ...err, serviceId: undefined }));
      setStatus((s) => (s === 'sent' ? 'idle' : s));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const set = (field) => (e) => {
    const value = field === 'phone' ? formatPhone(e.target.value) : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildBookingMessage({
      serviceName: service?.name,
      professionalName: professional?.name,
      date: values.date,
      time: values.time,
      name: values.name.trim(),
    })
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`booking-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await api.createBooking({
        serviceId: values.serviceId,
        professionalId: values.professionalId || undefined,
        date: values.date,
        time: values.time,
        name: values.name.trim(),
        phone: onlyDigits(values.phone),
      });
      setResult(response);
      setStatus('sent');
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

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setResult(null);
    setStatus('idle');
  };

  return (
    <section id="agendar" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 10% 0%, rgba(201,164,92,0.14), transparent 70%), radial-gradient(40% 40% at 100% 100%, rgba(201,164,92,0.08), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <RevealText
            lines={['SEU PRÓXIMO CORTE', 'COMEÇA AQUI.']}
            className="font-display text-[clamp(2.1rem,4.6vw,3.8rem)] font-medium leading-[1.06] text-white"
          />
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            Escolha o serviço, o dia e o horário que prefere. Ainda não mostramos horários livres: a
            equipe confirma a disponibilidade com você.
          </p>

          <motion.ol
            variants={staggerParent(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-10 space-y-5 border-l border-gold/30 pl-6"
          >
            {steps.map((text, i) => (
              <motion.li key={text} variants={riseIn} className="relative text-white/75">
                <span
                  className="absolute -left-[1.95rem] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-gold text-[0.68rem] font-semibold text-ink"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {text}
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-sm border border-gold/25 bg-ink-soft/80 p-6 shadow-deep backdrop-blur sm:p-10">
            {status === 'sent' ? (
              <div role="status" className="py-6 text-center">
                <CheckCircle2 className="mx-auto text-gold" size={44} strokeWidth={1.25} aria-hidden="true" />
                <h3 className="mt-5 font-display text-3xl text-white">Pedido recebido.</h3>
                <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/70">
                  {result?.persisted
                    ? result.message
                    : 'Recebemos o seu pedido, mas o registro automático de agendamentos ainda não está ativo. Para garantir o seu horário, confirme também pelo WhatsApp.'}
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button href={whatsappUrl} external icon={MessageCircle}>
                    Confirmar no WhatsApp
                  </Button>
                  <Button variant="ghost" onClick={reset}>
                    Fazer outro pedido
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Agendamento">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="booking-serviceId" label="Serviço" error={errors.serviceId}>
                    <select
                      id="booking-serviceId"
                      value={values.serviceId}
                      onChange={set('serviceId')}
                      aria-invalid={!!errors.serviceId}
                      aria-describedby={errors.serviceId ? 'booking-serviceId-error' : undefined}
                      className={inputClass}
                    >
                      <option value="">Selecione</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id} className="bg-ink-soft">
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {professionals.length > 0 && (
                    <Field id="booking-professionalId" label="Profissional">
                      <select
                        id="booking-professionalId"
                        value={values.professionalId}
                        onChange={set('professionalId')}
                        className={inputClass}
                      >
                        <option value="">Sem preferência</option>
                        {professionals.map((p) => (
                          <option key={p.id} value={p.id} className="bg-ink-soft">
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}

                  <Field id="booking-date" label="Data" error={errors.date}>
                    <input
                      id="booking-date"
                      type="date"
                      min={today}
                      value={values.date}
                      onChange={set('date')}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'booking-date-error' : undefined}
                      className={inputClass}
                    />
                  </Field>

                  <Field id="booking-time" label="Horário desejado" error={errors.time}>
                    <input
                      id="booking-time"
                      type="time"
                      value={values.time}
                      onChange={set('time')}
                      aria-invalid={!!errors.time}
                      aria-describedby={errors.time ? 'booking-time-error' : undefined}
                      className={inputClass}
                    />
                  </Field>

                  <Field id="booking-name" label="Seu nome" error={errors.name}>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={set('name')}
                      placeholder="Como podemos te chamar?"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className={inputClass}
                    />
                  </Field>

                  <Field id="booking-phone" label="Telefone" error={errors.phone}>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={set('phone')}
                      placeholder="(00) 00000-0000"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                      className={inputClass}
                    />
                  </Field>
                </div>

                {status === 'error' && (
                  <p role="alert" className="rounded-sm border border-[#ff9b8a]/40 bg-[#ff9b8a]/10 px-4 py-3 text-sm text-[#ffb9ac]">
                    Não conseguimos enviar o pedido agora. Tente de novo ou agende pelo WhatsApp.
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button type="submit" disabled={status === 'sending'} className="sm:flex-1">
                    {status === 'sending' ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Enviando
                      </span>
                    ) : (
                      'Enviar pedido'
                    )}
                  </Button>
                  <Button variant="ghost" href={whatsappUrl} external icon={MessageCircle} className="sm:flex-1">
                    Agendar pelo WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
