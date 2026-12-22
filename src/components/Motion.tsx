'use client';

import { useEffect } from 'react';

// Movimiento del sitio. Los estilos están en globals.css ("movimiento").
// Regla: el HTML llega visible y completo. Este componente solo oculta lo que todavía está debajo de la
// pantalla para mostrarlo al llegar, así que sin JavaScript (o si algo falla) no queda nada escondido.

const REVEAL = [
  '.section-head > *', '.prod-card', '.sale-panel', '.bk-band-card',
  '.presence-left > *', '.faq-grid > div:first-child', '.faq-item',
  '.contact-grid > div', '.pp-head', '.pp-steps li', '.pp-apps li', '.pp-specs', '.pp-table-wrap',
  '.pp-other', '.bk-formats li', '.bk-values', '.ct-types li', '.pp-cta .pp-wrap',
].join(',');

function reveal() {
  const io = new IntersectionObserver(entries => {
    let n = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      io.unobserve(el);
      // Quedó más arriba de la pantalla (salto con un link o scroll muy rápido): se muestra sin animar.
      if (e.boundingClientRect.bottom < 0) { el.classList.remove('rv'); continue; }
      // Los que entran juntos aparecen en cadena.
      el.style.setProperty('--rv-d', `${Math.min(n++, 5) * 80}ms`);
      el.classList.add('rv-in');
    }
    // El margen superior enorme hace que lo que ya quedó arriba también cuente como visto.
  }, { rootMargin: '100000px 0px -8% 0px' });

  // Al terminar se limpia todo, para no pisar los efectos propios de cada elemento (hover, etc.).
  const done = (e: AnimationEvent) => {
    if (e.animationName !== 'rv-up') return;
    const el = e.target as HTMLElement;
    el.classList.remove('rv', 'rv-in');
    el.style.removeProperty('--rv-d');
  };
  document.addEventListener('animationend', done);

  const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL))
    .filter(el => el.getBoundingClientRect().top > window.innerHeight);
  for (const el of els) { el.classList.add('rv'); io.observe(el); }

  return () => {
    io.disconnect();
    document.removeEventListener('animationend', done);
    for (const el of els) el.classList.remove('rv', 'rv-in');
  };
}

// Mapa: las rutas se dibujan desde la sede al llegar; el flujo corre solo mientras el mapa está a la vista.
function map() {
  const box = document.querySelector<HTMLElement>('.presence-map');
  if (!box) return;
  if (box.getBoundingClientRect().top > window.innerHeight) box.classList.add('draw');
  const io = new IntersectionObserver(([e]) => {
    box.classList.toggle('live', e.isIntersecting);
    if (e.isIntersecting) box.classList.add('drawn');
  }, { threshold: .3 });
  io.observe(box);
  return () => { io.disconnect(); box.classList.remove('draw', 'drawn', 'live'); };
}

// Pasar por un depósito de la lista (o del mapa) lo resalta en los dos lados.
function depots() {
  const root = document.querySelector<HTMLElement>('.presence');
  if (!root) return;
  let hot = '';
  const set = (name: string) => {
    if (name === hot) return;
    hot = name;
    root.classList.toggle('has-hot', !!name);
    root.querySelectorAll<HTMLElement>('[data-depot]').forEach(el => el.classList.toggle('hot', el.dataset.depot === name));
  };
  const over = (e: PointerEvent) =>
    set((e.target as Element).closest<HTMLElement>('.depot-chip[data-depot], .pm-pin[data-depot]')?.dataset.depot ?? '');
  const leave = () => set('');
  root.addEventListener('pointerover', over);
  root.addEventListener('pointerleave', leave);
  return () => { root.removeEventListener('pointerover', over); root.removeEventListener('pointerleave', leave); };
}

// Brillo que sigue al cursor en los paneles oscuros (solo con mouse).
function glow() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('.sale-panel, .bk-band-card'));
  const move = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  for (const el of els) el.addEventListener('pointermove', move, { passive: true });
  return () => { for (const el of els) el.removeEventListener('pointermove', move); };
}

// Números del hero que cuentan al entrar (solo escritorio). Arrancan únicamente si todavía no se ven.
function counters() {
  const strip = document.querySelector<HTMLElement>('.hero-photo .meta-strip');
  if (!strip) return;
  // Con la animación de entrada puesta (Intro.tsx) esperan a que se corra el telón.
  const root = document.documentElement.classList;
  const wait = root.contains('intro-on') && !root.contains('intro-fly');
  if (!wait && Number(getComputedStyle(strip).opacity) > .05) return;
  const items = Array.from(strip.querySelectorAll<HTMLElement>('.k')).map(el => {
    const text = el.textContent || '';
    return { el, text, pre: text.replace(/[\d.]+$/, ''), to: Number(text.replace(/\D/g, '')) };
  }).filter(i => i.to >= 10);
  const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  let t0 = 0;
  let raf = 0;
  const tick = (now: number) => {
    const k = Math.min(1, (now - t0) / 1900);
    const ease = 1 - (1 - k) ** 4;
    for (const i of items) i.el.textContent = k < 1 ? i.pre + fmt(Math.round(i.to * ease)) : i.text;
    if (k < 1) raf = requestAnimationFrame(tick);
  };
  const start = () => { t0 = performance.now(); raf = requestAnimationFrame(tick); };
  if (wait) {
    for (const i of items) i.el.textContent = i.pre + '0';
    window.addEventListener('lc-intro', start, { once: true });
  } else start();
  return () => { window.removeEventListener('lc-intro', start); cancelAnimationFrame(raf); for (const i of items) i.el.textContent = i.text; };
}

export default function Motion() {
  useEffect(() => {
    const undo = [depots()];
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      undo.push(reveal(), map());
      if (window.matchMedia('(hover: hover) and (min-width: 901px)').matches) undo.push(glow(), counters());
    }
    return () => undo.forEach(f => f?.());
  }, []);
  return null;
}
