import type { Metadata } from 'next';
import { PremiumAbout } from '@/components/premium-about';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description:
    '30 yılı aşkın deneyim, 1 milyon tonun üzerinde buğday unu üretimi ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikâyesi.',
  alternates: {
    canonical: '/hakkimizda',
    languages: {
      'tr-TR': '/hakkimizda',
      en: '/en/about',
    },
  },
  openGraph: {
    title: 'Hakkımızda | Unex Gıda',
    description:
      '30 yılı aşkın deneyim, 1 milyon tonun üzerinde buğday unu üretimi ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikâyesi.',
    url: '/hakkimizda',
    images: [{ url: '/media/paylasim/hakkimizda.jpg', width: 1200, height: 630, alt: 'Unex Gıda Hakkımızda' }],
  },
  twitter: {
    title: 'Hakkımızda | Unex Gıda',
    description:
      '30 yılı aşkın deneyim, 1 milyon tonun üzerinde buğday unu üretimi ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikâyesi.',
    images: ['/media/paylasim/hakkimizda.jpg'],
  },
};

export default function AboutPage() {
  return <PremiumAbout lang="tr" />;
}
