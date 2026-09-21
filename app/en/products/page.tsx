import type { Metadata } from 'next';
import { products } from '@/lib/data';
import { PageHero } from '@/components/page-hero';
import { ProductCard } from '@/components/product-card';
import { RevealGroup, RevealItem } from '@/components/motion-primitives';
import { translations } from '@/lib/translations';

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

export default function EnglishProductsPage() {
  const t = translations.en.products;
  return (
    <main className="page-main">
      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title}
            <span>.</span>
          </>
        }
        text={t.text}
        video="/urunlerimiz-hero.mp4"
        image="/quality-lab.jpg"
      />
      <section className="section-padding product-list-section">
        <div className="container">
          <RevealGroup className="product-grid">
            {products.map((product) => (
              <RevealItem key={product.slug}>
                <ProductCard product={product} lang="en" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </main>
  );
}