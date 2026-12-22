'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { SERVICES, SITE, waLink } from '@/data/site';
import { WaIcon } from '@/components/icons';
import SocialButtons from '@/components/Social';
import { trackLead } from '@/lib/leads';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="5" width="18" height="14" rx="0" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 22s-7-7-7-12a7 7 0 1 1 14 0c0 5-7 12-7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

// En celular el email no entra en una línea: se parte después de la arroba (<wbr/>), no en medio de la palabra.
const [EMAIL_USER, EMAIL_DOMAIN] = SITE.email.split('@');

export default function Contact() {
  // Consulta enviada: se guardan los links para reintentar si el navegador bloqueó la ventana de WhatsApp.
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  // Servicio con el que arranca el formulario. El <select> no es controlado: lo que se envía es siempre lo que se ve,
  // aunque el navegador haya restaurado el formulario por su cuenta.
  const [service, setService] = useState('');
  const doneRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const again = useRef(false);

  // El servicio llega elegido desde otra página (/?servicio=...) o desde un botón "Cotizar" de esta (data-service).
  useEffect(() => {
    const pick = (v: string | null | undefined) => {
      if (!v || !SERVICES.includes(v)) return;
      setService(v);
      if (selectRef.current) selectRef.current.value = v;
      setSent(null);
    };
    pick(new URLSearchParams(location.search).get('servicio'));
    const onClick = (e: MouseEvent) =>
      pick((e.target as Element | null)?.closest?.<HTMLElement>('[data-service]')?.dataset.service);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Al enviar, el formulario desaparece: el foco pasa al mensaje para que se anuncie, y si en el celular
  // quedó fuera de la pantalla se lo trae a la vista.
  useEffect(() => {
    if (sent) {
      const box = doneRef.current;
      box?.focus({ preventScroll: true });
      // Sin animación: WhatsApp se abre en otra pestaña en ese instante y un desplazamiento suave quedaría a medias.
      const r = box?.getBoundingClientRect();
      const covered = window.matchMedia('(max-width: 900px)').matches ? 118 : 72;
      if (r && (r.top < covered || r.bottom > window.innerHeight)) box?.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (again.current) {
      again.current = false;
      nameRef.current?.focus();
    }
  }, [sent]);

  const another = () => { again.current = true; setService(''); setSent(null); };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name    = fd.get('name')    as string;
    const email   = fd.get('email')   as string;
    const phone   = fd.get('phone')   as string;
    const service = fd.get('service') as string;
    const message = fd.get('message') as string;

    const lines = [
      `Hola, me comunico desde el sitio web de Logística Cuyo.`,
      ``,
      `*Nombre / Empresa:* ${name}`,
      `*Email:* ${email}`,
      phone   ? `*Teléfono:* ${phone}`   : null,
      service ? `*Servicio:* ${service}` : null,
      ``,
      `*Mensaje:*`,
      message,
    ].filter(l => l !== null).join('\n');

    // Queda registrado (planilla / email) antes de abrir WhatsApp.
    trackLead({ channel: 'form', source: 'formulario', name, email, phone, service, message,
      website: (fd.get('website') as string) || '' });

    const url = waLink(lines);
    window.open(url, '_blank', 'noopener,noreferrer');
    const subject = `Consulta desde la web: ${service || 'general'}`;
    setSent({
      wa: url,
      mail: `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.replace(/\*/g, ''))}`,
    });
  }

  const waUrl = waLink();

  return (
    <section id="contacto" className="contact">
      <div className="inner">
        <div className="contact-grid">
          <div>
            <div className="eyebrow" style={{ marginBottom: 16 }}>CONTACTO</div>
            <h2>Dejanos<br />tu consulta.</h2>
            <p className="lede">
              Contanos qué necesitás transportar y te preparamos una propuesta.
              Si necesitás respuesta inmediata, escribinos directo por WhatsApp.
            </p>

            <a href={waUrl} target="_blank" rel="noopener noreferrer"
               className="btn btn-wa btn-lg" style={{ marginTop: 8 }}>
              <WaIcon /> WhatsApp directo
            </a>

            <div className="channels">
              <div className="ch">
                <div className="ico"><PinIcon /></div>
                <div className="meta">
                  <div className="l">Dirección</div>
                  <div className="v"><a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">{SITE.address}</a></div>
                </div>
              </div>
              <div className="ch">
                <div className="ico"><PhoneIcon /></div>
                <div className="meta">
                  <div className="l">Teléfono · WhatsApp</div>
                  <div className="v">
                    <a href={`tel:+${SITE.phoneE164}`}>{SITE.phoneDisplay}</a>
                  </div>
                </div>
              </div>
              <div className="ch">
                <div className="ico"><MailIcon /></div>
                <div className="meta">
                  <div className="l">Email</div>
                  <div className="v"><a href={`mailto:${SITE.email}`}>{EMAIL_USER}@<wbr />{EMAIL_DOMAIN}</a></div>
                </div>
              </div>
            </div>
            <SocialButtons />
          </div>

          <div>
            {sent ? (
              <div className="contact-form form-success" role="status" tabIndex={-1} ref={doneRef}>
                <div className="icon" aria-hidden="true">✓</div>
                <div className="title">¡Recibido!</div>
                <div className="desc">Se abrió WhatsApp con tu consulta: tocá “Enviar” para que nos llegue.</div>
                <div className="retry">
                  <p>¿No se abrió WhatsApp?</p>
                  <a href={sent.wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa" data-lead-source="formulario-reintento">
                    <WaIcon /> Abrir WhatsApp
                  </a>
                  <a href={sent.mail} className="btn btn-ghost" data-lead-source="formulario-reintento">Enviar por email</a>
                </div>
                <button type="button" className="again" onClick={another}>Enviar otra consulta</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Cotizá tu operación</h3>
                <p className="sub">Contanos tu producto, volumen y destino. Te respondemos con propuesta.</p>

                {/* Campo trampa para bots: invisible para personas. */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="f-website">No completar</label>
                  <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="f-name">Nombre · Empresa</label>
                    <input ref={nameRef} id="f-name" name="name" type="text" placeholder="Juan Pérez — Bodegas Cuyo" autoComplete="name" maxLength={120} required />
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" name="email" type="email" placeholder="tu@empresa.com" autoComplete="email" maxLength={160} required />
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">Teléfono (opcional)</label>
                    <input id="f-phone" name="phone" type="tel" placeholder="+54 9 261 ..." autoComplete="tel" maxLength={60} />
                  </div>
                  <div className="field">
                    <label htmlFor="f-svc">Tipo de servicio</label>
                    <select ref={selectRef} id="f-svc" name="service" required defaultValue={service}>
                      <option value="" disabled>Seleccionar…</option>
                      {SERVICES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="f-msg">Mensaje</label>
                    <textarea id="f-msg" name="message" placeholder="Producto, volumen, origen-destino, fechas tentativas…" maxLength={2000} required />
                  </div>
                </div>

                <div className="submit">
                  <div className="legal">Al enviar, tu consulta queda registrada y aceptás que te contactemos por email, teléfono o WhatsApp. Ver <a href="/privacidad">política de privacidad</a>.</div>
                  <button type="submit" className="btn btn-accent btn-lg">
                    Enviar consulta <span className="arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
