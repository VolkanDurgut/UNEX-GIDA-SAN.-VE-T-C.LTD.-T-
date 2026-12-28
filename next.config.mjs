/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 88: büyük tesis fotoğrafları (asılları 3840 piksel); 75: küçük görseller.
  images: { qualities: [75, 88] },
  async redirects() {
    return [
      // Kalitemiz sayfası Üretim ile birleşti (25.12.2026); eski adresler yeni yerine gider.
      { source: '/kalitemiz', destination: '/uretim#kalite', permanent: true },
      { source: '/en/quality', destination: '/en/production#kalite', permanent: true },
      // unex.com.tr'deki eski sitenin adresleri (28.12.2026): Google'daki ve başka sitelerdeki bağlantılar kırılmasın.
      { source: '/urun/:slug', destination: '/urunlerimiz/:slug', permanent: true },
      { source: '/:no(\\d+)/:slug', destination: '/urunlerimiz/:slug', permanent: true },
      { source: '/referanslar', destination: '/hakkimizda', permanent: true },
    ];
  },
  // Temel tarayıcı güvenliği: sayfalar başka sitelerin içine gömülemez, dosya türleri tahmin edilmez.
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
