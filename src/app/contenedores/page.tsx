import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WaFloat from '@/components/WaFloat';
import LeadTracker from '@/components/LeadTracker';
import { WaIcon } from '@/components/icons';
import { BUNKA, CONTAINER_SALE, ISO_TANK, SERVICE_CONTAINERS, SITE, quoteHref, waLink } from '@/data/site';
import { SITE_URL } from '@/lib/site-url';

// Reemplaza a /contenedores de la web anterior (Wix), que Google ya tiene indexada.
const c = CONTAINER_SALE;
const TITLE = 'Venta de contenedores en Mendoza | Logística Cuyo';
const DESCRIPTION = 'Venta de contenedores marítimos de 20 y 40 pies, High Cube y reefer para transporte, almacenaje o carga refrigerada. Asesoramiento y cotización en Mendoza.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/contenedores' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/contenedores',
    type: 'website',
    locale: 'es_AR',
    siteName: 'Logística Cuyo',
    images: [{ url: c.image.src, alt: c.image.alt }],
  },
};

export default function ContenedoresPage() {
  const wa = waLink(c.waText);
  const quote = quoteHref(SERVICE_CONTAINERS);
  const related = [
    { href: `/productos/${ISO_TANK.id}`, title: ISO_TANK.title, desc: ISO_TANK.subtitle, img: ISO_TANK.images[0], color: ISO_TANK.color },
    { href: '/bunka', title: BUNKA.title, desc: 'Módulos habitacionales en contenedores', img: BUNKA.images[0], color: '#74C465' },
  ];
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: c.title, item: `${SITE_URL}/contenedores` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.title,
      description: DESCRIPTION,
      url: `${SITE_URL}/contenedores`,
      image: `${SITE_URL}${c.image.src}`,
      provider: { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: SITE.legalName, url: `${SITE_URL}/` },
    },
  ];

  return (
    <>
      <Nav waText={c.waText} />
      <main id="contenido" tabIndex={-1} className="pp" style={{ '--svc-color': 'var(--accent)' } as React.CSSProperties}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

        <section id="ficha" className="pp-hero">
          <div className="pp-wrap pp-hero-grid">
            <div className="pp-hero-text">
              <nav className="pp-crumbs" aria-label="Ruta de navegación">
                <a href="/">Inicio</a><span>/</span><a href="/#equipos">Equipos</a><span>/</span><span aria-current="page">{c.title}</span>
              </nav>
              <h1>{c.title}</h1>
              <p className="pp-lede">{c.text}</p>
              <p>{c.note}</p>
              <div className="pp-ctas" style={{ marginTop: 'var(--space-5)' }}>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg" data-lead-source="contenedores">
                  <WaIcon /> Consultar por WhatsApp
                </a>
                <a href={quote} className="btn btn-ghost btn-lg">Completar formulario <span className="arrow" aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="pp-hero-media">
              <div className="pgal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ct-photo" src={c.image.src} srcSet={c.image.srcSet} sizes="(max-width: 900px) calc(100vw - 32px), 620px"
                     alt={c.image.alt} fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-wrap">
            <div className="pp-head"><div className="eyebrow">TIPOS</div><h2>Contenedores de todo tipo y tamaño</h2></div>
            <ul className="ct-types">
              {c.types.map(t => (
                <li key={t.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt="" width={320} height={240} loading="lazy" />
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pp-section pp-alt">
          <div className="pp-wrap">
            <div className="pp-head"><div className="eyebrow">TAMBIÉN</div><h2>Otras soluciones en contenedores</h2></div>
            <div className="pp-others ct-related">
              {related.map(r => (
                <a key={r.href} href={r.href} className="pp-other" style={{ '--svc-color': r.color } as React.CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img.src} srcSet={r.img.srcSet} sizes="(max-width: 900px) 100vw, 600px" alt="" loading="lazy" />
                  <span className="t">{r.title}</span>
                  <span className="d">{r.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-cta">
          <div className="pp-wrap">
            <h2>¿Qué contenedor necesitás?</h2>
            <p>Contanos el uso, el tamaño y la cantidad, y te pasamos una propuesta.</p>
            <div className="pp-ctas">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg" data-lead-source="contenedores-cta">
                <WaIcon /> Consultar por WhatsApp
              </a>
              <a href={quote} className="btn btn-light btn-lg">Completar formulario <span className="arrow" aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WaFloat waText={c.waText} />
      <LeadTracker />
    </>
  );
}
