import type { Metadata } from 'next';
import { PremiumHome } from '@/components/premium-home';

export const metadata: Metadata = {
  title: 'Unex Gıda | Wheat Flour Production and Export',
  description:
    'A wheat flour producer and exporter with over 30 years of experience, producing more than 1 million tons and exporting to 50+ countries.',
  alternates: {
    canonical: '/en',
    languages: {
      'tr-TR': '/',
      en: '/en',
    },
  },
  openGraph: {
    locale: 'en_US',
    url: '/en',
    title: 'Unex Gıda | Wheat Flour Production and Export',
    description:
      'A wheat flour producer and exporter with over 30 years of experience, producing more than 1 million tons and exporting to 50+ countries.',
  },
};

export default function EnglishHomePage() {
  return <PremiumHome lang="en" />;
}
