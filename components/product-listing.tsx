import { ArrowDown } from 'lucide-react';
import { FlourCover, type SceneItem } from './flour-cover';
import { ProductCompare } from './product-compare';
import { ProductStage } from './product-stage';
import { bagImage, products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { TextReveal, Words } from './text-reveal';
import styles from './product-listing.module.css';

/** Kapaktaki diziliş: arkadan öne, soldan sağa (önde en çok kullanılan unlar). */
const order = ['cake', 'croissant', 'whole-wheat', 'paratha', 'kadayif', 'baklava', 'tortilla', 'noodle-and-pasta', 'chapati', 'biscuit', 'super-baker', 'pizza', 'arabic-bread', 'baker', 'multi-purpose', 'baker-plus'];

export function ProductListing({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const path = lang === 'tr' ? '/urunlerimiz/' : '/en/products/';
  const items: SceneItem[] = order.map((key) => {
    const { slug } = products.find((product) => product.slug === `${key}-flour`)!;
    return { slug, src: bagImage(slug, lang, 'un'), href: path + slug };
  });

  return (
    <main className="page-main">
      <FlourCover scene="liste" items={{ wide: items, tall: items }}>
        <h1 className="ph-hero-title">{t.products.title}</h1>
        <p>{t.products.text}</p>
        <a className="ph-btn ph-btn-gold" href="#product-range">{t.home.hero.cta} <ArrowDown size={18} aria-hidden="true" /></a>
      </FlourCover>
      <section id="product-range" className={styles.range} aria-labelledby="product-range-title">
        <div className="container">
          <TextReveal><h2 id="product-range-title" className={styles.heading}><Words>{lang === 'tr' ? 'Çok amaçlı' : 'Flour for'}</Words> <em><Words gold from={2}>{lang === 'tr' ? 'un çeşitleri' : 'every purpose'}</Words></em></h2></TextReveal>
          <ProductStage lang={lang} />
        </div>
      </section>
      <ProductCompare lang={lang} />
    </main>
  );
}
