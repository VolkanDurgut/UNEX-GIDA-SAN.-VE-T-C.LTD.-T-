import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetail } from '@/components/product-detail';
import { bagImage, flourName, products } from '@/lib/data';
import { productCopy } from '@/lib/product-copy';
import { translations } from '@/lib/translations';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  const copy = productCopy.en[slug];

  return {
    title: flourName(product, 'en'),
    description: `${copy.text} ${translations.en.productDetail.rows.uses}: ${copy.uses}.`,
    alternates: {
      canonical: `/en/products/${product.slug}`,
      languages: {
        'tr-TR': `/urunlerimiz/${product.slug}`,
        en: `/en/products/${product.slug}`,
      },
    },
    openGraph: {
          locale: 'en_US',
          url: `/en/products/${product.slug}`,
          images: [{ url: bagImage(product.slug, 'en'), width: 1920, height: 1920, alt: flourName(product, 'en') }],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  return <ProductDetail product={product} lang="en" />;
}
