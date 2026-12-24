import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetail } from '@/components/product-detail';
import { products } from '@/lib/data';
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

  const t = translations.en;
  const description = t.productDescription[slug as keyof typeof t.productDescription] ?? product.description;
  const use = t.productUse[slug as keyof typeof t.productUse] ?? product.use;

  return {
    title: product.name,
    description: `${description} Use: ${use}.`,
    alternates: {
      canonical: `/en/products/${product.slug}`,
      languages: {
        'tr-TR': `/urunlerimiz/${product.slug}`,
        en: `/en/products/${product.slug}`,
      },
    },
    openGraph: product.image
      ? {
          locale: 'en_US',
          url: `/en/products/${product.slug}`,
          images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
        }
      : undefined,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  return <ProductDetail product={product} lang="en" />;
}
