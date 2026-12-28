import type { Metadata } from 'next';
import { PlantTour } from '@/components/plant-tour';

const description = 'Unex Gıda’nın kalite, gıda güvenliği, çevre ve helal politikası, üretim ve depolama kapasitesi, belgeleri.';

export const metadata: Metadata = {
  title: 'Üretim ve Kalite',
  description,
  alternates: {
    canonical: '/uretim',
    languages: { 'tr-TR': '/uretim', en: '/en/production' },
  },
  openGraph: {
    url: '/uretim',
    title: 'Üretim ve Kalite | Unex Gıda',
    description: description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: 'Üretim ve Kalite | Unex Gıda', description: description, images: ['/media/paylasim/genel.jpg'] },
};

export default function ProductionPage() {
  return <PlantTour lang="tr" />;
}
