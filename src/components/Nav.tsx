'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE, NAV_ITEMS, NAV_FEATURED, waLink } from '@/data/site';
import { WaIcon } from '@/components/icons';

// Desde este ancho se ve el menú completo y el móvil se oculta (mismo corte que en globals.css).
const DESKTOP_MENU = '(min-width: 1101px)';

export default function Nav({ waText }: { waText?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Menú abierto: Escape lo cierra y devuelve el foco al botón; si la ventana pasa a ancho de escritorio, se cierra.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    const mq = window.matchMedia(DESKTOP_MENU);
    const onMq = () => { if (mq.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      // Links '#id' y '/#id': si la sección existe en esta página, scroll suave; si no, navegación normal.
      const a = (e.target as Element).closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const raw = a.getAttribute('href') || '';
      if (raw.startsWith('/#') && location.pathname !== '/') return;
      const href = raw.startsWith('/') ? raw.slice(1) : raw;
      if (href.length < 2) return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
      // "Saltar al contenido": además del scroll, el foco tiene que pasar al destino.
      if (el.tabIndex === -1 && el.hasAttribute('tabindex')) el.focus({ preventScroll: true });
      setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const waUrl = waLink(waText);

  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <nav className="nav" aria-label="Principal" style={scrolled ? { boxShadow: '0 1px 0 var(--hair)' } : {}}>
        <div className="nav-inner">
          <a href="/#top" className="nav-brand" aria-label={`${SITE.brand} — inicio`}>
            {SITE.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={SITE.logo} alt={SITE.brand} className="logo"
                   width={Math.round(34 * SITE.logoRatio)} height={34} fetchPriority="high" />
            ) : (
              <>
                <span className="mark">{SITE.monogram}</span>
                <span>Logística <span style={{ opacity: 0.55 }}>Cuyo</span></span>
              </>
            )}
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map(n => (
              <a key={n.id} href={`/#${n.id}`}>{n.label}</a>
            ))}
            <a href={NAV_FEATURED.href} className="nav-featured">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/bunka/bunka-symbol.png" alt="" width={17} height={16} />{NAV_FEATURED.label}
            </a>
          </div>

          <div className="nav-cta">
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
               className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: 13 }}>
              <WaIcon /> WhatsApp
            </a>
            <a href="/#contacto" className="btn btn-primary nav-cta-main"
               style={{ padding: '10px 18px', fontSize: 13 }}>
              Cotizar <span className="arrow" aria-hidden="true">→</span>
            </a>
            <button type="button" ref={burgerRef} className="nav-burger"
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={open} aria-controls="menu-movil"
                    onClick={() => setOpen(v => !v)}>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      <div id="menu-movil" className={`mobile-menu${open ? ' open' : ''}`}>
        {NAV_ITEMS.map(n => (
          <a key={n.id} href={`/#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a href={NAV_FEATURED.href} className="nav-featured" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bunka/bunka-symbol.png" alt="" width={21} height={20} />{NAV_FEATURED.label}
        </a>
        <div className="ctas">
          <a href="/#contacto" onClick={() => setOpen(false)} className="btn btn-primary btn-lg">
            Cotizar <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <WaIcon /> WhatsApp directo
          </a>
        </div>
      </div>
    </>
  );
}
