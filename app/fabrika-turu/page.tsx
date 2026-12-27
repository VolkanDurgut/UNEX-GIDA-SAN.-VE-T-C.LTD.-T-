import type { Metadata } from 'next';
import { PlantTabs } from '@/components/plant-tabs';

export const metadata: Metadata = {
  title: 'Fabrika Turu',
  description: 'Buğdayın una yolculuğu: Unex Gıda fabrikasında depolamadan paketlemeye fotoğraf ve videolarla adım adım tur, fabrika galerisi.',
  alternates: {
    canonical: '/fabrika-turu',
    languages: { 'tr-TR': '/fabrika-turu', en: '/en/factory-tour' },
  },
};

export default function FactoryTourPage() {
  return <main lang="tr"><PlantTabs lang="tr" /></main>;
}
