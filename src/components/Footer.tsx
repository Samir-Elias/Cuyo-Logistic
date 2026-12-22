import { SITE, CATALOG, waLink } from '@/data/site';
import { WaIcon } from '@/components/icons';
import { InstagramIcon, LinkedInIcon } from '@/components/Social';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="inner">
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>
                LOGÍSTICA · CUYO · AR · CL · UY · PY
                <span className="dot"></span>
              </span>
            ))}
          </div>
        </div>

        <div className="cols">
          <div className="col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logoDark} alt="Logística Cuyo S.A." className="foot-logo"
                 width={Math.round(52 * SITE.logoRatio)} height={52} loading="lazy" />
            <div style={{ color: 'rgba(255,255,255,.65)', maxWidth: '36ch', lineHeight: 1.55, fontSize: 14.5 }}>
              {SITE.tagline} Desde el año {SITE.since}.
              Sede central en Mendoza, Argentina.
            </div>
            <div className="foot-social">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="soc-ig"><InstagramIcon /></a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="soc-in"><LinkedInIcon /></a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="soc-wa"><WaIcon size={19} /></a>
            </div>
          </div>

          <div className="col">
            <p className="foot-h">Productos</p>
            <ul>
              {CATALOG.map(s => (
                <li key={s.id}><a href={`/productos/${s.id}`}>{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div className="col">
            <p className="foot-h">Empresa</p>
            <ul>
              <li><a href="/#productos">Productos</a></li>
              <li><a href="/contenedores">Venta de contenedores</a></li>
              <li><a href="/bunka">Bunka módulos</a></li>
              <li><a href="/#presencia">Presencia internacional</a></li>
              <li><a href="/#faq">Preguntas frecuentes</a></li>
              <li><a href="/#contacto">Contacto</a></li>
            </ul>
          </div>

          <div className="col">
            <p className="foot-h">Contacto</p>
            <ul>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={`tel:+${SITE.phoneE164}`}>{SITE.phoneDisplay}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">{SITE.address}</a></li>
            </ul>
          </div>
        </div>

        <div className="legal">
          <span>© {year} Logística Cuyo S.A. — Todos los derechos reservados.</span>
          <span><a href="/privacidad">Política de privacidad</a> · Mendoza · Argentina</span>
        </div>
      </div>
    </footer>
  );
}
