import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

const description = 'The quality, food safety, environmental and halal policy of Unex Gıda, with production and storage capacity and certificates.';

export const metadata: Metadata = {
  title: 'Production and Quality',
  description,
  alternates: {
    canonical: '/en/production',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
  openGraph: {
    locale: 'en_US', url: '/en/production',
    title: 'Production and Quality | Unex Gıda',
    description: description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: 'Production and Quality | Unex Gıda', description: description, images: ['/media/paylasim/genel.jpg'] },
};

export default function ProductionPage() {
  return <PlantTour lang="en" />;
}
