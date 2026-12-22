import type { Metadata } from 'next';
import Intro from '@/components/Intro';
import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import Products from '@/components/sections/Products';
import Equipment from '@/components/sections/Equipment';
import BunkaBand from '@/components/sections/BunkaBand';
import Presence from '@/components/sections/Presence';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import WaFloat from '@/components/WaFloat';
import SectionIndex from '@/components/SectionIndex';
import LeadTracker from '@/components/LeadTracker';
import { COUNTRIES, SITE } from '@/data/site';
import { SITE_URL } from '@/lib/site-url';

const TITLE = 'Logística Cuyo | Flexitanks, IBC y contenedores en Mendoza';
const DESCRIPTION = 'Flexitanks, IBC, big bags e ISO tanks para graneles. Venta de contenedores y módulos Bunka. Agente oficial de LAF en Argentina, Uruguay, Chile y Paraguay.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Logística Cuyo',
    description: 'Empaque inteligente, logística sin retorno. Flexitanks, IBC, big bags, dry bulk liners, ISO tanks y contenedores desde Argentina, Uruguay, Chile y Paraguay.',
    url: '/',
    type: 'website',
    locale: 'es_AR',
    siteName: 'Logística Cuyo',
  },
};

// Datos de la empresa para Google y los buscadores con IA. Todo sale de src/data/site.ts.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${SITE_URL}/#org`,
      name: SITE.brand,
      legalName: SITE.legalName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-icon.png`,
      image: `${SITE_URL}/opengraph-image.jpg`,
      description: DESCRIPTION,
      foundingDate: String(SITE.since),
      telephone: `+${SITE.phoneE164}`,
      email: SITE.email,
      address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressCountry: 'AR' },
      areaServed: COUNTRIES.map(c => ({ '@type': 'Country', name: c.name })),
      sameAs: [SITE.instagram, SITE.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#web`,
      url: `${SITE_URL}/`,
      name: SITE.brand,
      inLanguage: 'es-AR',
      publisher: { '@id': `${SITE_URL}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Intro />
      <Nav />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Products />
        <Equipment />
        <BunkaBand />
        <Presence />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WaFloat />
      <SectionIndex />
      <LeadTracker />
    </>
  );
}
