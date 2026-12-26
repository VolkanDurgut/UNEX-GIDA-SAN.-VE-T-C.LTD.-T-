import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Üretim ve Kalite',
  description: 'Unex Gıda tesisinde buğdayın una yolculuğu, üretim ve depolama kapasitesi, kalite politikası ve belgeler.',
  alternates: {
    canonical: '/uretim',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="tr" />;
}
