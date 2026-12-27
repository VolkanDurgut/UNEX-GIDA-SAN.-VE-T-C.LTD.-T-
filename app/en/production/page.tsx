import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Production and Quality',
  description: 'The quality, food safety, environmental and halal policy of Unex Gıda, with production and storage capacity and certificates.',
  alternates: {
    canonical: '/en/production',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="en" />;
}
