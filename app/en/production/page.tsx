import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Production and Quality',
  description: 'The journey from wheat to flour at the Unex Gıda mill, with production and storage capacity, quality policy and certificates.',
  alternates: {
    canonical: '/en/production',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="en" />;
}
