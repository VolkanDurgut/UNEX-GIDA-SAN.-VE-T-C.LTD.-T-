import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { bagImage, flourName, formatSpec, products, type Product } from '@/lib/data';
import { productCopy } from '@/lib/product-copy';
import { translations, type Lang } from '@/lib/translations';
import { ExportQuote } from './export-quote';
import { FlourCover } from './flour-cover';
import { Reveal, RevealGroup, RevealItem } from './motion-primitives';
import listing from './product-listing.module.css';
import styles from './product-detail.module.css';

const number = (value: string) => Number(value.replace(/[^\d,]/g, '').replace(',', '.'));
/** Bir teknik değerin 16 un içindeki yeri (%). Kül değerleri çok dağınık olduğu için ölçek logaritmiktir. */
const position = (value: number, all: number[]) => {
  const [low, high] = [Math.log(Math.min(...all)), Math.log(Math.max(...all))];
  return 3 + ((Math.log(value) - low) / (high - low || 1)) * 94;
};

export function ProductDetail({ product, lang }: { product: Product; lang: Lang }) {
  const t = translations[lang];
  const d = t.productDetail;
  const copy = productCopy[lang][product.slug];
  const uses = t.productUse as Record<string, string>;
  const specLabels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};
  const base = lang === 'en' ? '/en/products' : '/urunlerimiz';
  const index = products.indexOf(product);
  const related = [1, 2, 3, 4].map((step) => products[(index + step) % products.length]);
  const scene = [{ slug: product.slug, src: bagImage(product.slug, lang, 'un') }, { slug: product.food, src: `/media/urunler/yemek/${product.food}.webp`, food: true }];

  const whole = product.slug === 'whole-wheat-flour';
  const rows: [string, string][] = [
    ...(lang === 'tr' ? [['İngilizce adı', product.name]] as [string, string][] : []),
    [d.rows.uses, copy.uses],
    [d.rows.type, whole ? d.typeWhole : d.type],
    [d.rows.storage, d.storage],
    [d.rows.shelf, d.shelf],
    // Elek ve renk değeri beyaz un içindir; tam buğday ununun kendi değeri gelince eklenir.
    ...(whole ? [] : [[d.rows.sieve, d.sieve], [d.rows.look, d.look]] as [string, string][]),
    [d.rows.lab, d.lab],
    [d.rows.allergen, d.allergen],
    [d.rows.bag, t.exportPage.bagValue],
    [d.rows.hs, '1101.00'],
    [d.rows.maker, 'Unex Gıda San. ve Tic. Ltd. Şti.'],
    [d.rows.origin, d.origin],
  ];

  return (
    <main className="page-main">
      <FlourCover scene="urun" items={{ wide: scene, tall: scene }}>
        <Link className={styles.back} href={base}><ArrowLeft size={16} aria-hidden="true" />{t.nav.products}</Link>
        <h1 className="ph-hero-title">{flourName(product, lang)}</h1>
        <p>{uses[product.slug]}</p>
        <ExportQuote lang={lang} product={product.slug} />
      </FlourCover>

      <section className={styles.story} aria-labelledby="product-story">
        <Reveal className="container">
          <h2 id="product-story" className={listing.heading}>{copy.title[0]} <em>{copy.title[1]}</em></h2>
          <p>{copy.text}</p>
        </Reveal>
      </section>

      <section className={styles.profile} aria-labelledby="product-profile">
        <div className="container">
          <h2 id="product-profile" className={listing.heading}>{d.profileTitle} <em>{d.profileTitleEm}</em></h2>
          <dl className={styles.scales}>
            {product.specs.map(([label, value]) => {
              const all = products.flatMap(({ specs }) => specs.filter(([name]) => name === label).map(([, v]) => number(v)));
              const at = position(number(value), all);
              return (
                <div key={label}>
                  <dt>{specLabels[label] ?? label}</dt>
                  <dd>
                    <span className={styles.scale} aria-hidden="true">
                      {[...new Set(all)].map((v) => <i key={v} style={{ left: `${position(v, all)}%` }} />)}
                      <u style={{ width: `${at}%` }} />
                      <b style={{ left: `${at}%` }} />
                    </span>
                    <strong>{formatSpec(value, lang)}</strong>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className={styles.info} aria-labelledby="product-info">
        <Reveal className="container">
          <h2 id="product-info" className={listing.heading}>{d.infoTitle} <em>{d.infoTitleEm}</em></h2>
          <dl className={styles.rows}>
            {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            <div>
              <dt>{d.rows.certificates}</dt>
              <dd><Link href={lang === 'en' ? '/en/production#belgeler' : '/uretim#belgeler'}>ISO 9001, ISO 22000, {lang === 'en' ? 'Halal' : 'Helal'}<ArrowRight size={15} aria-hidden="true" /></Link></dd>
            </div>
          </dl>
        </Reveal>
      </section>

      <section className={styles.related} aria-labelledby="related-products">
        <div className="container">
          <h2 id="related-products" className={listing.heading}>{d.relatedTitle} <em>{d.relatedTitleEm}</em></h2>
          <RevealGroup className={styles.relatedGrid}>
            {related.map((flour) => {
              const { slug, food } = flour;
              return (
              <RevealItem key={slug}>
                <Link href={`${base}/${slug}`}>
                  <span className={styles.pair}>
                    <span><Image src={bagImage(slug, lang)} alt="" fill sizes="(max-width: 700px) 40vw, 260px" /></span>
                    <span><Image src={`/media/urunler/yemek/${food}.webp`} alt="" fill sizes="(max-width: 700px) 32vw, 190px" /></span>
                  </span>
                  <strong>{flourName(flour, lang)}</strong>
                  <small>{uses[slug]}</small>
                </Link>
              </RevealItem>
              );
            })}
          </RevealGroup>
          <Reveal className={styles.closing}>
            <h2 className={listing.heading}>{d.closingTitle} <em>{d.closingTitleEm}</em></h2>
            <div>
              <ExportQuote lang={lang} product={product.slug} />
              <Link className="ph-link" href={base}>{d.all}<ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
