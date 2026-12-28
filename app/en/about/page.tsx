import type { Metadata } from 'next';
import { PremiumAbout } from '@/components/premium-about';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Over 30 years of experience, more than 1 million metric tons of wheat flour produced, and exports to 50+ countries — the story of Unex Gıda.',
  alternates: {
    canonical: '/en/about',
    languages: {
      'tr-TR': '/hakkimizda',
      en: '/en/about',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'About Us | Unex Gıda',
    description:
      'Over 30 years of experience, more than 1 million metric tons of wheat flour produced, and exports to 50+ countries — the story of Unex Gıda.',
    url: '/en/about',
    images: [{ url: '/media/paylasim/hakkimizda.jpg', width: 1200, height: 630, alt: 'Unex Gıda About Us' }],
  },
  twitter: {
    title: 'About Us | Unex Gıda',
    description:
      'Over 30 years of experience, more than 1 million metric tons of wheat flour produced, and exports to 50+ countries — the story of Unex Gıda.',
    images: ['/media/paylasim/hakkimizda.jpg'],
  },
};

export default function EnglishAboutPage() {
  return <PremiumAbout lang="en" />;
}
