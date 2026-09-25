import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, PackageOpen } from 'lucide-react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion-primitives';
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

export default async function EnglishProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFound();

  const t = translations.en;
  const description = t.productDescription[slug as keyof typeof t.productDescription] ?? product.description;
  const placeholderLines = t.productDetail.placeholder.split('\n');

  return (
    <main className="page-main">
      <section className="product-detail section-padding">
        <div className="container detail-grid">
          <Reveal direction="left">
            <div className={`detail-visual ${product.image ? 'has-image' : ''}`}>
              {product.image ? (
                <div className="img-wrap">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 900px) 90vw, 500px"
                  />
                </div>
              ) : (
                <div className="placeholder large">
                  <PackageOpen size={38} />
                  <span>
                    {placeholderLines[0]}
                    <br />
                    {placeholderLines[1]}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="detail-copy">
              <p className="eyebrow">{t.productDetail.eyebrow}</p>
              <h1>{product.name}</h1>
              <p className="detail-lead">{description}</p>

              <div className="specs">
                {product.specs.map(([label, value]) => (
                  <div className="spec" key={label}>
                    <span>{t.specLabels[label as keyof typeof t.specLabels] ?? label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <Link href="/en/contact?form=message" className="button button-gold">
                {t.productDetail.cta} <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="related section-padding">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t.productDetail.relatedEyebrow}</p>
            <h2>{t.productDetail.relatedTitle}</h2>
          </Reveal>
          <RevealGroup className="related-strip">
            {products
              .filter((item) => item.slug !== product.slug)
              .slice(0, 5)
              .map((item) => (
                <RevealItem key={item.slug}>
                  <ProductCard product={item} lang="en" />
                </RevealItem>
              ))}
          </RevealGroup>
        </div>
      </section>
    </main>
  );
}