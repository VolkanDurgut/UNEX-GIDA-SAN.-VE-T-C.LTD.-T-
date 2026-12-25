import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, PackageOpen } from 'lucide-react';
import { formatSpec, products, type Product } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { ProductCard } from './product-card';
import { RevealGroup, RevealItem } from './motion-primitives';
import styles from './product-catalog.module.css';

export function ProductDetail({ product, lang }: { product: Product; lang: Lang }) {
  const t = translations[lang];
  const english = lang === 'en';
  const description = english
    ? t.productDescription[product.slug as keyof typeof t.productDescription] ?? product.description
    : product.description;
  const specLabels: Readonly<Record<string, string>> | undefined = english ? translations.en.specLabels : undefined;

  return (
    <main className={`page-main ${styles.detail}`}>
      <section className={styles.detailIntro} aria-labelledby="product-title">
        <div className="container">
          <Link className={styles.back} href={english ? '/en/products' : '/urunlerimiz'}>
            <ArrowLeft size={17} aria-hidden="true" /> {t.nav.products}
          </Link>
          <div className={styles.detailLayout}>
            <div className={styles.details}>
              <p className="ph-label">{t.productDetail.eyebrow}</p>
              <h1 id="product-title">{product.name}</h1>
              <p className={styles.description}>{description}</p>
              <dl className={styles.specs}>
                {product.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{specLabels?.[label] ?? label}</dt>
                    <dd>{formatSpec(value, lang)}</dd>
                  </div>
                ))}
              </dl>
              <Link className="ph-btn ph-btn-gold" href={english ? '/en/contact?form=message' : '/iletisim?form=message'}>
                {t.productDetail.cta} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.pack}>
              {product.image ? (
                <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 900px) 88vw, 560px" />
              ) : (
                <div className="placeholder">
                  <PackageOpen size={32} aria-hidden="true" />
                  {t.productDetail.placeholder.replace('\n', ' ')}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.related} aria-labelledby="related-products">
        <div className="container">
          <p className="ph-label">{t.productDetail.relatedEyebrow}</p>
          <h2 id="related-products" className="ph-h2">{t.productDetail.relatedTitle}</h2>
          <RevealGroup className={styles.relatedGrid}>
            {products.filter((item) => item.slug !== product.slug).map((item) => (
              <RevealItem key={item.slug}>
                <ProductCard product={item} lang={lang} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </main>
  );
}
