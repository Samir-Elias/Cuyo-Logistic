import type { MetadataRoute } from 'next';
import { CATALOG } from '@/data/site';
import { SITE_URL } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  // Fecha del último cambio de contenido (no la del deploy: Google ignora fechas que cambian siempre).
  const now = new Date('2026-12-22');
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...CATALOG.map(p => ({
      url: `${SITE_URL}/productos/${p.id}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/contenedores`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/bunka`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/privacidad`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
