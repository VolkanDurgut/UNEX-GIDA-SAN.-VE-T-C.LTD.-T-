import { ArrowDown } from 'lucide-react';
import { PageHero } from './page-hero';
import { ProductFilterGrid } from './product-filter-grid';
import { ProductCompare } from './product-compare';
import { translations, type Lang } from '@/lib/translations';
import styles from './product-catalog.module.css';

export function ProductListing({ lang }: { lang: Lang }) {
  const t = translations[lang];

  return (
    <main className={`page-main ${styles.listing}`}>
      <PageHero
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        text={t.products.text}
        video="/urunlerimiz-hero.mp4"
        action={
          <a className="ph-btn ph-btn-gold" href="#product-range">
            {t.home.hero.cta} <ArrowDown size={18} aria-hidden="true" />
          </a>
        }
      />
      <section
        id="product-range"
        className={`section-padding product-list-section ${styles.range}`}
        aria-labelledby="product-range-title"
      >
        <div className="container">
          <h2 id="product-range-title" className="ph-h2">{t.products.filterAria}</h2>
          <ProductFilterGrid lang={lang} />
        </div>
      </section>
      <ProductCompare lang={lang} />
    </main>
  );
}
