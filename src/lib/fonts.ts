import { DM_Sans, Geist_Mono, Instrument_Serif, Outfit, Space_Grotesk } from 'next/font/google';

// next/font baja las tipografías en el build y las sirve desde el propio sitio: no se consulta a Google al visitar.
// Se precargan solo las que usa el primer pantallazo.
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' });
const dm = DM_Sans({ subsets: ['latin'], axes: ['opsz'], variable: '--font-dm', display: 'swap' });
// "logística sin retorno." en el título: DM Sans itálica en escritorio, Instrument Serif en celular.
const dmItalic = DM_Sans({ subsets: ['latin'], axes: ['opsz'], style: 'italic', variable: '--font-dm-italic', display: 'swap', preload: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-serif', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', preload: false });

export const fontVars = [grotesk, dm, dmItalic, serif, mono].map(f => f.variable).join(' ');

// Tipografía de la marca Bunka (brandbook): solo en la página /bunka y la franja de la home.
export const outfit = Outfit({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-bunka', display: 'swap', preload: false });
