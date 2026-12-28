import type { Metadata } from 'next';
import { ExportPageContent } from '@/components/export-page-content';

const description =
  "Exports to more than 50 countries and more than 1 million metric tons of wheat flour produced — Unex Gıda's consistent export supply.";

export const metadata: Metadata = {
  title: 'Export',
  description,
  alternates: {
    canonical: '/en/export',
    languages: {
      'tr-TR': '/ihracat',
      en: '/en/export',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Export | Unex Gıda',
    description,
    url: '/en/export',
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda Export' }],
  },
  twitter: {
    title: 'Export | Unex Gıda',
    description,
    images: ['/media/paylasim/genel.jpg'],
  },
};

export default function EnglishExportPage() {
  return <ExportPageContent lang="en" />;
}
