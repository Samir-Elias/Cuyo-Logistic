import type { NextConfig } from 'next';

const DAY = 60 * 60 * 24;
// Fotos y logos de /public: el navegador los guarda 30 días. Si se reemplaza una foto, cambiarle el nombre.
const longCache = [{ key: 'Cache-Control', value: `public, max-age=${30 * DAY}, stale-while-revalidate=${7 * DAY}` }];

const nextConfig: NextConfig = {
  // ESLint no está instalado en el proyecto. Los errores de TypeScript sí frenan el build.
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,

  async redirects() {
    return [
      // Direcciones de la web anterior (Wix) que Google tiene indexadas. /contenedores ahora es una página propia.
      { source: '/flexis', destination: '/productos/flexitanks', permanent: true },
      { source: '/modulos', destination: '/bunka', permanent: true },
      { source: '/inicio', destination: '/', permanent: true },
      { source: '/productos', destination: '/#productos', permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      { source: '/productos/:file(.*\\.(?:webp|jpg|png))', headers: longCache },
      { source: '/bunka/:file(.*\\.(?:webp|png))', headers: longCache },
      { source: '/:file(logo.*\\.svg|laf-logo\\.png)', headers: longCache },
    ];
  },
};

export default nextConfig;
