import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Üretim',
  description: 'Unex Gıda tesisinde buğdayın depolamadan öğütmeye, laboratuvardan paketlemeye uzanan yolculuğunu keşfedin.',
  alternates: {
    canonical: '/uretim',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="tr" />;
}
