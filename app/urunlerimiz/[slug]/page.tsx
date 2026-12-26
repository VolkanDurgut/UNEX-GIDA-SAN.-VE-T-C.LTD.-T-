import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetail } from '@/components/product-detail';
import { products } from '@/lib/data';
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
    title: product.name,
    description: `${copy.text} ${translations.tr.productDetail.rows.uses}: ${copy.uses}.`,
    alternates: {
      canonical: `/urunlerimiz/${product.slug}`,
      languages: {
        'tr-TR': `/urunlerimiz/${product.slug}`,
        en: `/en/products/${product.slug}`,
      },
    },
    openGraph: product.image
      ? {
          url: `/urunlerimiz/${product.slug}`,
          images: [{ url: product.image, width: 1200, height: 1200, alt: product.name }],
        }
      : undefined,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  return <ProductDetail product={product} lang="tr" />;
}
