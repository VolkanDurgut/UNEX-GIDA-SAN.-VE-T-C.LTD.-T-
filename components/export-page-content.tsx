import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from './motion-primitives';
import { ExportQuote } from './export-quote';
import { ShipmentJourney } from './shipment-journey';
import { ShipmentScene } from './shipment-scene';
import { CertificateList } from './certificate-list';
import { formatSpec, products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import styles from './export-page.module.css';

export function ExportPageContent({ lang }: { lang: Lang }) {
  const { exportPage: t, nav } = translations[lang];
  const tr = lang === 'tr';
  const uses: Record<string, string> = translations[lang].productUse;
  const specLabels: Record<string, string> = tr ? {} : translations.en.specLabels;

  return (
    <main className={`page-main ${styles.page}`}>
      {/* Harita vektördür, her ekranda nettir. Tekirdağ'dan yayılan ışık belirli bir ülke ya da rota göstermez. */}
      <section className={`page-hero ph-hero ph-hero-g2 inner-hero ${styles.cover}`}>
        <div className={styles.world} aria-hidden="true"><i /><b /></div>
        <div className={styles.coverCopy}>
          <h1 className="ph-hero-title">{t.title} <em>{t.titleEm}</em></h1>
          <p>{t.text}</p>
          <a className="ph-btn ph-btn-gold" href="#shipping">{t.cta}<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section className={styles.shipping} id="shipping" aria-labelledby="shipping-title">
        <Reveal className={`container ${styles.center}`}>
          <h2 id="shipping-title">{t.shippingTitle} <em>{t.shippingTitleEm}</em></h2>
          <p>{t.shippingText}</p>
          <div className={styles.photo}>
            <Image src="/media/sevkiyat-filo.webp" width={1024} height={768} unoptimized alt={t.photoAlt} />
          </div>
        </Reveal>
      </section>

      <ShipmentJourney steps={t.steps} label={t.journey}><ShipmentScene /></ShipmentJourney>

      <section className={styles.range} aria-labelledby="range-title">
        <div className={`container ${styles.center}`}>
          <h2 id="range-title">{t.rangeTitle} <em>{t.rangeTitleEm}</em></h2>
          <RevealGroup className={styles.products}>
            {products.map(({ slug, name, image, specs }) => (
              <RevealItem key={slug}>
                <Link className={styles.product} href={`${tr ? '/urunlerimiz' : '/en/products'}/${slug}`}>
                  <span className={styles.bag}>
                    <Image src={image!} alt="" fill sizes="(max-width: 700px) 38vw, 220px" />
                  </span>
                  <span className={styles.info}>
                    <strong>{name}</strong>
                    <small>{uses[slug]}</small>
                    {specs.map(([label, value]) => (
                      <span key={label} className={styles.spec}><span>{specLabels[label] ?? label}</span><b>{formatSpec(value, lang)}</b></span>
                    ))}
                    <span className={styles.spec}><span>{t.bag}</span><b>{t.bagValue}</b></span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <Link className="ph-link" href={tr ? '/katalog' : '/en/catalog'}>{t.catalog}<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <Reveal className={`container ${styles.center}`}>
          <CertificateList lang={lang} />
          <Link href={tr ? '/uretim#belgeler' : '/en/production#belgeler'} className="ph-link">{nav.quality}<ArrowRight size={17} aria-hidden="true" /></Link>
          <h2 id="closing-title">{t.contactTitle} <em>{t.contactTitleEm}</em></h2>
          <div className={styles.actions}>
            <ExportQuote lang={lang} />
            <Link href={tr ? '/iletisim?form=message' : '/en/contact?form=message'} className="ph-link">{t.contact}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
