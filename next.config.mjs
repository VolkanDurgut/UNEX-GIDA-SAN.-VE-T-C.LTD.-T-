/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Kalitemiz sayfası Üretim ile birleşti (25.12.2026); eski adresler yeni yerine gider.
  async redirects() {
    return [
      { source: '/kalitemiz', destination: '/uretim#kalite', permanent: true },
      { source: '/en/quality', destination: '/en/production#kalite', permanent: true },
    ];
  },
};

export default nextConfig;
