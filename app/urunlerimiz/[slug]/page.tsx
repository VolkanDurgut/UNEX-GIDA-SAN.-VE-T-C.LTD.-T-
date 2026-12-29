import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { ProductDetail } from '@/components/product-detail';
import { products } from '@/lib/data';
import { productMeta, productParams, productTrail } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = productParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? productMeta(product, 'tr') : {};
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  return (
    <>
      <JsonLd data={productTrail(product, 'tr')} />
      <ProductDetail product={product} lang="tr" />
    </>
  );
}
