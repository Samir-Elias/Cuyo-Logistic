'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES, HERO_VIDEO } from '@/data/site';

const SLIDE_MS = 6500;
const WIDTHS = [800, 1280, 1920, 2400];
const N = HERO_SLIDES.length;

// Las URLs de Unsplash aceptan ?w=; generamos un srcset para no bajar 2400px en un teléfono.
const srcSet = (src: string) =>
  src.includes('images.unsplash.com')
    ? WIDTHS.map(w => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ')
    : undefined;

export default function HeroMedia() {
  // step cuenta los cambios: la foto activa es step % N y la anterior queda debajo durante el fundido.
  const [step, setStep] = useState(0);
  // Solo la primera foto va en el HTML inicial; el resto se agrega cuando la página ya cargó.
  const [extras, setExtras] = useState(false);
  const [useVideo, setUseVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 901px)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = !!conn?.saveData;

    const onLoad = () => {
      if (HERO_VIDEO.src && desktop && !reduced && !saveData) setUseVideo(true);
      if (!reduced && !saveData) setExtras(true);
    };
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);

  useEffect(() => {
    if (!extras || videoReady || N < 2) return;
    const t = setInterval(() => {
      const box = boxRef.current;
      // Con la pestaña en segundo plano o el hero fuera de la pantalla no se avanza (ni se bajan más fotos).
      if (!box || document.hidden || box.getBoundingClientRect().bottom <= 0) return;
      // Si la próxima foto todavía no cargó, se espera a la vuelta siguiente en vez de fundir a un fondo vacío.
      const imgs = box.querySelectorAll<HTMLImageElement>('img.slide');
      const next = imgs[(step + 1) % N];
      if (!next?.complete || !next.naturalWidth) return;
      setStep(step + 1);
    }, SLIDE_MS);
    return () => clearInterval(t);
  }, [extras, videoReady, step]);

  // Se montan la foto actual y la siguiente; las demás se bajan recién cuando les toca.
  const slides = HERO_SLIDES.slice(0, extras ? Math.min(N, step + 2) : 1);
  const active = step % N;
  const prev = step > 0 ? (step - 1) % N : -1;

  return (
    <div className="bgimg hero-media" ref={boxRef}>
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.src}
          src={s.src}
          srcSet={srcSet(s.src)}
          sizes="100vw"
          alt={i === 0 ? s.alt : ''}
          aria-hidden={i === 0 ? undefined : true}
          className={`slide${i === active ? ' on' : i === prev ? ' prev' : ''}`}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'low'}
          decoding="async"
        />
      ))}

      {useVideo && (
        <video
          ref={videoRef}
          className={`hero-video${videoReady ? ' on' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_SLIDES[0]?.src}
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
        >
          {HERO_VIDEO.srcWebm && <source src={HERO_VIDEO.srcWebm} type="video/webm" />}
          <source src={HERO_VIDEO.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
