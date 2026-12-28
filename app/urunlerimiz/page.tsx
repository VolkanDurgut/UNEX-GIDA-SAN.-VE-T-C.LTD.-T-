import type { Metadata } from 'next';
import { ProductListing } from '@/components/product-listing';

export const metadata: Metadata = {
  title: 'Ürünlerimiz',
  description:
    'Unex Gıda un gamı: ekmek, pizza, yassı ekmek, kek, bisküvi, baklava, kadayıf, makarna ve noodle üretimi için un çeşitleri.',
  alternates: {
    canonical: '/urunlerimiz',
    languages: {
      'tr-TR': '/urunlerimiz',
      en: '/en/products',
    },
  },
  openGraph: {
    title: 'Ürünlerimiz | Unex Gıda',
    description:
      'Unex Gıda un gamı: ekmek, pizza, yassı ekmek, kek, bisküvi, baklava, kadayıf, makarna ve noodle üretimi için un çeşitleri.',
    url: '/urunlerimiz',
    images: [{ url: '/media/paylasim/urunler.jpg', width: 1200, height: 630, alt: 'Unex Gıda Ürünleri' }],
  },
  twitter: {
    title: 'Ürünlerimiz | Unex Gıda',
    description:
      'Unex Gıda un gamı: ekmek, pizza, yassı ekmek, kek, bisküvi, baklava, kadayıf, makarna ve noodle üretimi için un çeşitleri.',
    images: ['/media/paylasim/urunler.jpg'],
  },
};

export default function ProductsPage() {
  return <ProductListing lang="tr" />;
}
