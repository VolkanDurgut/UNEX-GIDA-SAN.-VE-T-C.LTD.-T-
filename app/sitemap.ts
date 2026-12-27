import type { MetadataRoute } from 'next';
import { products } from '@/lib/data';

const siteUrl = 'https://www.unex.com.tr';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/hakkimizda', '/uretim', '/en/production', '/fabrika-turu', '/en/factory-tour', '/urunlerimiz', '/katalog', '/ihracat', '/iletisim', '/gorusme-planla'].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteUrl}/urunlerimiz/${product.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
