import type { Metadata } from 'next';
import { ProductListing } from '@/components/product-listing';

export const metadata: Metadata = {
  title: 'Our Products',
  description:
    'The Unex Gıda flour range: flour for bread, pizza, flatbread, cakes, biscuits, baklava, kadayif, pasta and noodles.',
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
      'The Unex Gıda flour range: flour for bread, pizza, flatbread, cakes, biscuits, baklava, kadayif, pasta and noodles.',
    url: '/en/products',
    images: [{ url: '/media/paylasim/urunler.jpg', width: 1200, height: 630, alt: 'Unex Gıda Products' }],
  },
  twitter: {
    title: 'Our Products | Unex Gıda',
    description:
      'The Unex Gıda flour range: flour for bread, pizza, flatbread, cakes, biscuits, baklava, kadayif, pasta and noodles.',
    images: ['/media/paylasim/urunler.jpg'],
  },
};

export default function ProductsPage() {
  return <ProductListing lang="en" />;
}
