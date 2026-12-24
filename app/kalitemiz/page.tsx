import type { Metadata } from 'next';
import { QualityPageContent } from '@/components/quality-page-content';

export const metadata: Metadata = {
  title: 'Kalitemiz',
  description:
    'Kalite kontrolden ürün güvenilirliğine — Unex Gıda\'nın buğday unu üretim standartları ve ortaklarımıza sunduğumuz kesintisiz destek.',
  alternates: {
    canonical: '/kalitemiz',
    languages: {
      'tr-TR': '/kalitemiz',
      en: '/en/quality',
    },
  },
  openGraph: {
    title: 'Kalitemiz | Unex Gıda',
    description:
      'Kalite kontrolden ürün güvenilirliğine — Unex Gıda\'nın buğday unu üretim standartları ve ortaklarımıza sunduğumuz kesintisiz destek.',
    url: '/kalitemiz',
    images: [{ url: '/kalitemiz-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Kalite Laboratuvarı' }],
  },
  twitter: {
    title: 'Kalitemiz | Unex Gıda',
    description:
      'Kalite kontrolden ürün güvenilirliğine — Unex Gıda\'nın buğday unu üretim standartları ve ortaklarımıza sunduğumuz kesintisiz destek.',
    images: ['/kalitemiz-og.jpg'],
  },
};

export default function QualityPage() {
  return <QualityPageContent lang="tr" />;
}
