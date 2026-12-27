import type { Metadata } from 'next';
import { PremiumHome } from '@/components/premium-home';

export const metadata: Metadata = {
  title: 'Unex Gıda | Wheat Flour Production and Export',
  description:
    'A wheat flour producer and exporter with over 30 years of experience, with more than 1 million metric tons of flour produced and exports to 50+ countries.',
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
      'A wheat flour producer and exporter with over 30 years of experience, with more than 1 million metric tons of flour produced and exports to 50+ countries.',
  },
};

export default function EnglishHomePage() {
  return <PremiumHome lang="en" />;
}
