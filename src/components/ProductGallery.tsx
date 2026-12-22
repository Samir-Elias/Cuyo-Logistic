'use client';

import { useEffect, useRef, useState } from 'react';
import type { Product } from '@/data/site';

// Galería deslizable (touch / trackpad) con flechas y puntos para mouse.
// Sirve para productos y para cualquier galería con título, fotos y crédito opcional.
export type GalleryData = Pick<Product, 'title' | 'images' | 'photoCredit'>;

// Marcador transparente: sin src, el navegador escribe el texto alternativo y ensancha la columna.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

// priority: la galería está arriba de todo en la página (fichas y /bunka) y su primera foto define la velocidad de carga.
export default function ProductGallery({ p, priority = false }: { p: GalleryData; priority?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const cur = useRef(0); // índice actual sin esperar al scroll (clicks rápidos)
  const target = useRef<number | null>(null); // destino de un scroll por botón en curso
  const n = p.images.length;
  // Hasta que la galería está por verse (y la página terminó de cargar) solo se baja la primera foto.
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const t = track.current;
    if (!t || n < 2) return;
    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        setArmed(true);
        io?.disconnect();
      }, { rootMargin: '200px 0px' });
      io.observe(t);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); io?.disconnect(); };
  }, [n]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const onScroll = () => {
      const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
      // Durante un scroll por botón se ignoran las posiciones intermedias.
      if (target.current !== null) {
        if (i !== target.current) return;
        target.current = null;
      }
      cur.current = i;
      setIdx(i);
    };
    // Un gesto manual (touch, rueda, arrastre) cancela el destino del botón.
    const manual = () => { target.current = null; setArmed(true); };
    t.addEventListener('scroll', onScroll, { passive: true });
    for (const ev of ['touchstart', 'wheel', 'pointerdown'] as const) t.addEventListener(ev, manual, { passive: true });
    // Si cambia el ancho (rotar el celular, abrir el modal) la posición en px queda desalineada:
    // se realinea a la foto actual. Si pasa de oculto (0px) a visible, vuelve a la primera foto.
    let lastW = t.clientWidth;
    const ro = new ResizeObserver(() => {
      const w = t.clientWidth;
      if (!w) { lastW = 0; return; }
      if (lastW === 0) { cur.current = 0; setIdx(0); }
      lastW = w;
      target.current = null;
      t.scrollTo({ left: cur.current * w, behavior: 'instant' as ScrollBehavior });
    });
    ro.observe(t);
    return () => {
      ro.disconnect();
      t.removeEventListener('scroll', onScroll);
      for (const ev of ['touchstart', 'wheel', 'pointerdown'] as const) t.removeEventListener(ev, manual);
    };
  }, []);

  const go = (i: number) => {
    const t = track.current;
    if (!t) return;
    const next = (i + n) % n;
    setArmed(true);
    cur.current = next;
    target.current = next;
    setIdx(next);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: next * t.clientWidth, behavior: calm ? 'auto' : 'smooth' });
    // Respaldo: si el scroll suave se interrumpe, resincroniza con la posición real.
    window.setTimeout(() => {
      if (target.current !== next) return;
      target.current = null;
      const real = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
      cur.current = real;
      setIdx(real);
    }, 900);
  };

  return (
    <div className="pgal">
      <div
        className="pgal-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label={`Fotos de ${p.title}`}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(cur.current + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur.current - 1); }
        }}
      >
        {p.images.map((img, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={i === 0 || armed ? img.src : BLANK}
            srcSet={i === 0 || armed ? img.srcSet : undefined}
            sizes="(max-width: 900px) calc(100vw - 32px), 620px"
            alt={img.alt}
            loading={priority && i === 0 ? 'eager' : 'lazy'}
            fetchPriority={priority && i === 0 ? 'high' : undefined}
            decoding="async"
            aria-hidden={i !== idx ? true : undefined}
          />
        ))}
      </div>

      {n > 1 && (
        <>
          <button type="button" className="pgal-btn prev" aria-label="Foto anterior" onClick={() => go(cur.current - 1)}>‹</button>
          <button type="button" className="pgal-btn next" aria-label="Foto siguiente" onClick={() => go(cur.current + 1)}>›</button>
          <div className="pgal-dots" aria-hidden="true">
            {p.images.map((_, i) => <span key={i} className={i === idx ? 'on' : ''} />)}
          </div>
          {/* Los puntos son decorativos: la posición se anuncia a los lectores de pantalla. */}
          <span className="sr-only" aria-live="polite" aria-atomic="true">Foto {idx + 1} de {n}</span>
        </>
      )}
      {p.photoCredit && <span className="pgal-credit">Foto: {p.photoCredit}</span>}
    </div>
  );
}
