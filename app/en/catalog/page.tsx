import type { Metadata } from 'next';
import { CatalogPageContent } from '@/components/catalog-page-content';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
  alternates: {
    canonical: '/en/catalog',
    languages: {
      'tr-TR': '/katalog',
      en: '/en/catalog',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Catalog | Unex Gıda',
    description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
    url: '/en/catalog',
    images: [{ url: '/media/paylasim/katalog.jpg', width: 1200, height: 630, alt: 'Unex Gıda Team' }],
  },
  twitter: {
    title: 'Catalog | Unex Gıda',
    description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
    images: ['/media/paylasim/katalog.jpg'],
  },
};

export default function EnglishCatalogPage() {
  return <CatalogPageContent lang="en" />;
}
