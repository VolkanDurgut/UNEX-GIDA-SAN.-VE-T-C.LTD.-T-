import type { MetadataRoute } from 'next';
import { products } from '@/lib/data';
import { alternates, pages, productPath, siteUrl } from '@/lib/seo';

/** Her sayfanın Türkçe ve İngilizce adresi; arama motorları ikisini birbirinin karşılığı olarak görür. */
const all: [tr: string, en: string][] = [
  ...Object.values(pages).map(({ tr, en }): [string, string] => [tr.path, en.path]),
  ...products.map(({ slug }): [string, string] => [productPath(slug, 'tr'), productPath(slug, 'en')]),
];
const url = (path: string) => `${siteUrl}${path === '/' ? '' : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return all.flatMap(([tr, en]) => [tr, en].map((path) => ({
    url: url(path),
    changeFrequency: 'monthly' as const,
    priority: path === '/' || path === '/en' ? 1 : 0.7,
    alternates: { languages: alternates(url(tr), url(en)) },
  })));
}
