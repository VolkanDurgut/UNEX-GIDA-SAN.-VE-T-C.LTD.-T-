import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatSpec, products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import styles from './product-compare.module.css';

const copy = {
  tr: {
    title: 'Teknik değerler', accent: 'yan yana',
    product: 'Ürün', use: 'Kullanım alanı', bag: 'Çuval',
    customTitle: 'Üretiminize özel', customAccent: 'formülasyon',
    customText: 'Üretim sürecinizi birlikte inceliyor, deneme üretimleriyle ihtiyacınıza uygun unu geliştiriyoruz.',
    factors: ['Üretim hattı gereklilikleri', 'İklim ve fermantasyon koşulları', 'Son ürünün özellikleri', 'Makine ve proses yöntemleri'],
    factorsLabel: 'Birlikte değerlendirdiklerimiz',
    cta: 'Bize Ulaşın', contact: '/iletisim?form=message',
  },
  en: {
    title: 'Technical values', accent: 'side by side',
    product: 'Product', use: 'Application', bag: 'Bag',
    customTitle: 'Formulated for', customAccent: 'your production',
    customText: 'We review your production process together and develop the right flour through trial production.',
    factors: ['Production line requirements', 'Climate and fermentation conditions', 'Characteristics of the end product', 'Machinery and processing methods'],
    factorsLabel: 'What we review together',
    cta: 'Contact Us', contact: '/en/contact?form=message',
  },
};

/** Altı unun karşılaştırma tablosu ve müşteriye özel formülasyon (kaynak: ürün verisi ve UNEX kataloğu). */
export function ProductCompare({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const uses = translations[lang].productUse as Record<string, string>;
  const labels = products[0].specs.map(([label]) => label);
  const specLabels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};
  const path = lang === 'en' ? '/en/products/' : '/urunlerimiz/';

  return (
    <section className={styles.section} aria-labelledby="compare-title">
      <div className="container">
        <Reveal>
          <h2 id="compare-title" className="ph-h2">{t.title} <em>{t.accent}</em></h2>
          <div className={styles.scroll} tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t.product}</th>
                  <th scope="col">{t.use}</th>
                  {labels.map((label) => <th scope="col" key={label}>{specLabels[label] ?? label}</th>)}
                  <th scope="col">{t.bag}</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row"><Link href={path + product.slug}>{product.name}</Link></th>
                    <td>{uses[product.slug]}</td>
                    {product.specs.map(([label, value]) => <td key={label}>{formatSpec(value, lang)}</td>)}
                    <td>{product.weight} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className={styles.custom}>
          <div>
            <h2 className="ph-h2 ph-h2-light">{t.customTitle} <em>{t.customAccent}</em></h2>
            <p>{t.customText}</p>
            <Link href={t.contact} className="ph-btn ph-btn-gold">{t.cta} <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ul aria-label={t.factorsLabel}>
            {t.factors.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
