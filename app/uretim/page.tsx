import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

export const metadata: Metadata = {
  title: 'Üretim ve Kalite',
  description: 'Unex Gıda’nın kalite, gıda güvenliği, çevre ve helal politikası, üretim ve depolama kapasitesi, belgeleri.',
  alternates: {
    canonical: '/uretim',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
};

export default function ProductionPage() {
  return <PlantTour lang="tr" />;
}
