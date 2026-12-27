import type { Metadata } from 'next';
import { PlantTabs } from '@/components/plant-tabs';

export const metadata: Metadata = {
  title: 'Factory Tour',
  description: 'From wheat to flour: a step-by-step tour of the Unex Gıda mill in photos and videos, from storage to packing, with a gallery.',
  alternates: {
    canonical: '/en/factory-tour',
    languages: { 'tr-TR': '/fabrika-turu', en: '/en/factory-tour' },
  },
};

export default function FactoryTourPage() {
  return <main lang="en"><PlantTabs lang="en" /></main>;
}
