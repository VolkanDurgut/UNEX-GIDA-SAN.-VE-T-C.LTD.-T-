import type { Metadata } from 'next';
import { ExportPageContent } from '@/components/export-page-content';

const description =
  "50'den fazla ülkeye ihracat, 1.000.000 tonun üzerinde işlenen buğday unu — Unex Gıda'nın istikrarlı ihracat tedariki.";

export const metadata: Metadata = {
  title: 'İhracat',
  description,
  alternates: {
    canonical: '/ihracat',
    languages: {
      'tr-TR': '/ihracat',
      en: '/en/export',
    },
  },
  openGraph: {
    title: 'İhracat | Unex Gıda',
    description,
    url: '/ihracat',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Unex Gıda İhracat' }],
  },
  twitter: {
    title: 'İhracat | Unex Gıda',
    description,
    images: ['/og-image.jpg'],
  },
};

export default function ExportPage() {
  return <ExportPageContent lang="tr" />;
}
