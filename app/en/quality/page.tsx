import type { Metadata } from 'next';
import { QualityPageContent } from '@/components/quality-page-content';

export const metadata: Metadata = {
  title: 'Quality',
  description:
    "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
  alternates: {
    canonical: '/en/quality',
    languages: {
      'tr-TR': '/kalitemiz',
      en: '/en/quality',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Quality | Unex Gıda',
    description:
      "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
    url: '/en/quality',
    images: [{ url: '/kalitemiz-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Quality Lab' }],
  },
  twitter: {
    title: 'Quality | Unex Gıda',
    description:
      "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
    images: ['/kalitemiz-og.jpg'],
  },
};

export default function EnglishQualityPage() {
  return <QualityPageContent lang="en" />;
}
