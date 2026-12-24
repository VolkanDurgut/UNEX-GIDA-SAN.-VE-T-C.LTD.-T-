import type { Metadata } from 'next';
import { ProductListing } from '@/components/product-listing';

export const metadata: Metadata = {
  title: 'Our Products',
  description:
    'Biscuit Flour, Multi-Purpose Flour, Baker Flour, Baker Plus Flour, Super Baker Flour and Noodle & Pasta Flour — the Unex Gıda wheat flour range.',
  alternates: {
    canonical: '/en/products',
    languages: {
      'tr-TR': '/urunlerimiz',
      en: '/en/products',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Our Products | Unex Gıda',
    description:
      'Biscuit Flour, Multi-Purpose Flour, Baker Flour, Baker Plus Flour, Super Baker Flour and Noodle & Pasta Flour — the Unex Gıda wheat flour range.',
    url: '/en/products',
    images: [{ url: '/kalitemiz-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Products' }],
  },
  twitter: {
    title: 'Our Products | Unex Gıda',
    description:
      'Biscuit Flour, Multi-Purpose Flour, Baker Flour, Baker Plus Flour, Super Baker Flour and Noodle & Pasta Flour — the Unex Gıda wheat flour range.',
    images: ['/kalitemiz-og.jpg'],
  },
};

export default function ProductsPage() {
  return <ProductListing lang="en" />;
}
