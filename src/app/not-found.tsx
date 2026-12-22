import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WaFloat from '@/components/WaFloat';
import LeadTracker from '@/components/LeadTracker';
import { WaIcon } from '@/components/icons';
import { BUNKA, CATALOG, CONTAINER_SALE, waLink } from '@/data/site';

export const metadata: Metadata = { title: 'Página no encontrada | Logística Cuyo' };

export default function NotFound() {
  const links = [
    ...CATALOG.map(p => ({ href: `/productos/${p.id}`, label: p.title })),
    { href: '/contenedores', label: CONTAINER_SALE.title },
    { href: '/bunka', label: BUNKA.title },
  ];
  return (
    <>
      <Nav />
      <main id="contenido" tabIndex={-1} className="pp">
        <section id="no-encontrada" className="pp-hero nf">
          <div className="pp-wrap">
            <div className="eyebrow">ERROR 404</div>
            <h1>No encontramos esta página</h1>
            <p className="nf-lede">Puede que el enlace haya cambiado. Desde acá podés seguir:</p>
            <ul className="nf-links">
              {links.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            </ul>
            <div className="pp-ctas">
              <a href="/" className="btn btn-primary btn-lg">Ir al inicio <span className="arrow" aria-hidden="true">→</span></a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg" data-lead-source="pagina-404">
                <WaIcon /> WhatsApp directo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WaFloat />
      <LeadTracker />
    </>
  );
}
