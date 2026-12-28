import type { Metadata } from 'next';
import { PlantTabs } from '@/components/plant-tabs';

const description = 'Buğdayın una yolculuğu: Unex Gıda fabrikasında depolamadan paketlemeye fotoğraf ve videolarla adım adım tur, fabrika galerisi.';

export const metadata: Metadata = {
  title: 'Fabrika Turu',
  description,
  alternates: {
    canonical: '/fabrika-turu',
    languages: { 'tr-TR': '/fabrika-turu', en: '/en/factory-tour' },
  },
  openGraph: {
    url: '/fabrika-turu',
    title: 'Fabrika Turu | Unex Gıda',
    description: description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: 'Fabrika Turu | Unex Gıda', description: description, images: ['/media/paylasim/genel.jpg'] },
};

export default function FactoryTourPage() {
  return <main lang="tr"><PlantTabs lang="tr" /></main>;
}
