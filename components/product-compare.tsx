import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { flourName, formatSpec, products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { ExportQuote } from './export-quote';
import { SortedTitle } from './letters';
import { Prose, TextReveal, Words } from './text-reveal';
import listing from './product-listing.module.css';
import styles from './product-compare.module.css';

const copy = {
  tr: {
    title: 'Teknik değerler', accent: 'yan yana',
    product: 'Ürün', use: 'Kullanım alanı',
    customTitle: 'Üretime özel', customAccent: 'formülasyon',
    customText: 'Standart ürünlerin dışında Unex, müşterinin üretim sürecini birlikte inceler ve deneme üretimleriyle ihtiyaca uygun unu geliştirir. Çalışmada üretim hattı, iklim ve fermantasyon koşulları, makine yöntemleri ve son üründen beklenen özellikler esas alınır.',
    catalog: 'Kataloğu inceleyin', catalogHref: '/katalog',
  },
  en: {
    title: 'Technical values', accent: 'side by side',
    product: 'Product', use: 'Application',
    customTitle: 'Formulated for', customAccent: 'each production',
    customText: 'Beyond its standard range, Unex reviews the production process together with the customer and develops the right flour through trial production. The work is based on the production line, climate and fermentation conditions, processing methods and the qualities expected of the end product.',
    catalog: 'View the catalog', catalogHref: '/en/catalog',
  },
};

/** 16 unun karşılaştırma tablosu ve müşteriye özel formülasyon (kaynak: ürün verisi ve UNEX kataloğu). */
export function ProductCompare({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const uses = translations[lang].productUse as Record<string, string>;
  const labels = products[0].specs.map(([label]) => label);
  const specLabels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};
  const path = lang === 'en' ? '/en/products/' : '/urunlerimiz/';

  return (
    <section className={styles.section} aria-labelledby="compare-title">
      <div className="container">
        <TextReveal>
          <h2 id="compare-title" className={listing.heading}><Words>{t.title}</Words> <em><Words gold from={2}>{t.accent}</Words></em></h2>
        </TextReveal>
        <Reveal>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t.product}</th>
                  <th scope="col">{t.use}</th>
                  {labels.map((label) => <th scope="col" key={label}>{specLabels[label] ?? label}</th>)}
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row"><Link href={path + product.slug}>{flourName(product, lang)}</Link></th>
                    <td>{uses[product.slug]}</td>
                    {labels.map((label) => {
                      const value = product.specs.find(([name]) => name === label)?.[1];
                      return <td key={label}>{value ? formatSpec(value, lang) : '–'}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <TextReveal className={styles.custom}>
          <SortedTitle className={listing.heading} title={t.customTitle} accent={t.customAccent} />
          <p><Prose>{t.customText}</Prose></p>
          <div className={styles.actions}>
            <ExportQuote lang={lang} />
            <Link className="ph-link" href={t.catalogHref}>{t.catalog}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}
