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
  const copy = productCopy.tr[slug];

  return {
    title: flourName(product, 'tr'),
    description: `${copy.text} ${translations.tr.productDetail.rows.uses}: ${copy.uses}.`,
    alternates: {
      canonical: `/urunlerimiz/${product.slug}`,
      languages: {
        'tr-TR': `/urunlerimiz/${product.slug}`,
        en: `/en/products/${product.slug}`,
      },
    },
    openGraph: {
          url: `/urunlerimiz/${product.slug}`,
          images: [{ url: bagImage(product.slug, 'tr'), width: 1920, height: 1920, alt: flourName(product, 'tr') }],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  return <ProductDetail product={product} lang="tr" />;
}
