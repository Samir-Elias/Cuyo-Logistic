import { SITE } from '@/data/site';

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
    </svg>
  );
}

// Botones con el color de cada plataforma (los colores están en globals.css: .soc-ig, .soc-in).
export default function SocialButtons() {
  return (
    <div className="social">
      <p className="l">Seguinos</p>
      <div className="row">
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn soc-ig"><InstagramIcon /> Instagram</a>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn soc-in"><LinkedInIcon /> LinkedIn</a>
      </div>
    </div>
  );
}
