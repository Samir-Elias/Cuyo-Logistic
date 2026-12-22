import type { Metadata } from 'next';
import './globals.css';
import Motion from '@/components/Motion';
import { fontVars } from '@/lib/fonts';
import { SITE_URL } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Logística Cuyo — Empaque inteligente, logística sin retorno',
  description:
    'Transporte de graneles y graneles consolidados: flexitanks, IBC, big bags, dry bulk liners e ISO tanks. Venta de contenedores y módulos habitacionales Bunka. Agente oficial de LAF en Argentina, Chile, Uruguay y Paraguay.',
  keywords: ['logística', 'graneles', 'flexitank', 'IBC', 'big bag', 'dry bulk liner', 'ISO tank', 'venta de contenedores', 'módulos habitacionales', 'LAF', 'Mendoza', 'Argentina', 'Chile', 'Uruguay', 'Paraguay'],
  openGraph: {
    title: 'Logística Cuyo',
    description: 'Empaque inteligente, logística sin retorno. Flexitanks, IBC, big bags, dry bulk liners, ISO tanks y contenedores desde Argentina, Chile, Uruguay y Paraguay.',
    locale: 'es_AR',
    type: 'website',
    siteName: 'Logística Cuyo',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // La animación de entrada agrega clases a <html> antes de que arranque React.
    <html lang="es-AR" className={fontVars} suppressHydrationWarning>
      <body>
        {children}
        <Motion />
        {/* Sin JavaScript las galerías muestran solo la primera foto: se sacan los marcadores vacíos de las demás. */}
        <noscript><style>{'.pgal-track img[src^="data:"]{display:none}'}</style></noscript>
      </body>
    </html>
  );
}
