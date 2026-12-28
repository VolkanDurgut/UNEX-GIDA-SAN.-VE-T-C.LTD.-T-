import type { Metadata } from 'next';
import { PlantTabs } from '@/components/plant-tabs';

const description = 'From wheat to flour: a step-by-step tour of the Unex Gıda mill in photos and videos, from storage to packing, with a gallery.';

export const metadata: Metadata = {
  title: 'Factory Tour',
  description,
  alternates: {
    canonical: '/en/factory-tour',
    languages: { 'tr-TR': '/fabrika-turu', en: '/en/factory-tour' },
  },
  openGraph: {
    locale: 'en_US', url: '/en/factory-tour',
    title: 'Factory Tour | Unex Gıda',
    description: description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: 'Factory Tour | Unex Gıda', description: description, images: ['/media/paylasim/genel.jpg'] },
};

export default function FactoryTourPage() {
  return <main lang="en"><PlantTabs lang="en" /></main>;
}
