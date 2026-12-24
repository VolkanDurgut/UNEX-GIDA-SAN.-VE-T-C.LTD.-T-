import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Production',
  description: 'Follow wheat through the Unex Gıda mill, from grain storage and milling to the laboratory and packing line.',
  alternates: {
    canonical: '/en/production',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="en" />;
}
