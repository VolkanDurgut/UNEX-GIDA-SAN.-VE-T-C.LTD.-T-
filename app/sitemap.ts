import type { MetadataRoute } from 'next';
import { products } from '@/lib/data';

const siteUrl = 'https://www.unex.com.tr';

/** Her sayfanın Türkçe ve İngilizce adresi; arama motorları ikisini birbirinin karşılığı olarak görür. */
const pages: [tr: string, en: string][] = [
  ['', '/en'],
  ['/hakkimizda', '/en/about'],
  ['/baskanin-mesaji', '/en/chairmans-message'],
  ['/uretim', '/en/production'],
  ['/fabrika-turu', '/en/factory-tour'],
  ['/ihracat', '/en/export'],
  ['/urunlerimiz', '/en/products'],
  ['/katalog', '/en/catalog'],
  ['/iletisim', '/en/contact'],
  ['/gorusme-planla', '/en/schedule-a-meeting'],
  ['/kvkk', '/en/privacy'],
  ...products.map(({ slug }): [string, string] => [`/urunlerimiz/${slug}`, `/en/products/${slug}`]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(([tr, en]) => [tr, en].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === tr && !tr ? 1 : 0.7,
    alternates: { languages: { 'tr-TR': `${siteUrl}${tr}`, en: `${siteUrl}${en}` } },
  })));
}
