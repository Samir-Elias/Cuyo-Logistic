import { Geist_Mono, Instrument_Serif, Inter, Outfit, Space_Grotesk } from 'next/font/google';

// next/font baja las tipografías en el build y las sirve desde el propio sitio: no se consulta a Google al visitar.
// Se precargan solo las que usa el primer pantallazo.
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' });
// Inter: tipografía de textos del manual de marca de Logística Cuyo.
const inter = Inter({ subsets: ['latin'], axes: ['opsz'], variable: '--font-inter', display: 'swap' });
// "logística sin retorno." en el título: Inter itálica en escritorio, Instrument Serif en celular.
const interItalic = Inter({ subsets: ['latin'], axes: ['opsz'], style: 'italic', variable: '--font-inter-italic', display: 'swap', preload: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', preload: false });

export const fontVars = [grotesk, inter, interItalic, serif, mono].map(f => f.variable).join(' ');

// Tipografía de la marca Bunka (brandbook): solo en la página /bunka y la franja de la home.
export const outfit = Outfit({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-bunka', display: 'swap', preload: false });
