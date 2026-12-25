import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PageHero } from './page-hero';
import { Reveal } from './motion-primitives';
import { ExportQuote } from './export-quote';
import { CertificateList } from './certificate-list';
import { QualityProductShowcase } from './quality-product-showcase';
import { meetingHref, premiumContent } from '@/lib/premium-content';
import { translations, type Lang } from '@/lib/translations';
import styles from './export-page.module.css';

// Başlıklar UNEX kataloğundan ("Lojistik ve İhracat Kapasitesi").
const logistics = {
  tr: [
    ['Esnek ambalaj', '25 kg ve 50 kg çuvalların yanında ihtiyaca göre ambalaj seçenekleri.'],
    ['İhracata hazır belgeler', 'Sevkiyat belgeleri ihracat sürecine uygun hazırlanır.'],
    ['Teslimat planlaması', 'Yükleme ve varış, siparişle birlikte planlanır.'],
    ['Lojistik koordinasyonu', 'Taşıma, lojistik iş ortaklarımızla birlikte yürütülür.'],
  ],
  en: [
    ['Flexible packaging', 'Packaging options on request alongside 25 kg and 50 kg bags.'],
    ['Export-ready documents', 'Shipping documents are prepared for the export process.'],
    ['Delivery planning', 'Loading and arrival are planned together with the order.'],
    ['Logistics coordination', 'Transport is carried out with our logistics partners.'],
  ],
};

export function ExportPageContent({ lang }: { lang: Lang }) {
  const { exportPage: t, nav } = translations[lang];
  const tr = lang === 'tr';
  const network = tr ? 'İhracat ağımız' : 'Our export network';
  const qualityHref = tr ? '/kalitemiz#quality-standards' : '/en/quality#quality-standards';
  const contactHref = tr ? '/iletisim?form=message' : '/en/contact?form=message';

  return (
    <main className={`page-main ${styles.page}`}>
      <PageHero
        eyebrow={t.eyebrow}
        title={<>{t.title}<br /><em>{t.titleEm}</em></>}
        text={t.text}
        image="/media/dji0077-1920.webp"
        imageClassName={styles.heroImage}
        action={
          <>
            <a className="ph-btn ph-btn-ghost" href="#export-network">
              {network} <ArrowDown size={18} aria-hidden="true" />
            </a>
            <ExportQuote lang={lang} />
          </>
        }
      />

      <section className={styles.network} id="export-network" aria-labelledby="export-network-title">
        <div className={`container ${styles.grid}`}>
          <Reveal className={styles.intro}>
            <h2 className="ph-h2 ph-h2-light" id="export-network-title">{network}</h2>
            <p>{t.p1}</p>
          </Reveal>
          <Reveal className={styles.map}>
            <Image src="/export-network-map-transparent.png" width={1600} height={873}
              alt={tr ? 'Türkiye merkezli Unex ihracat ağının dünya haritası' : 'World map of the Unex export network from Türkiye'}
              sizes="(max-width: 860px) 100vw, (max-width: 1440px) 56vw, 820px" />
          </Reveal>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="export-partnership">
        <div className="container">
          <div className={styles.story}>
            <Reveal className={styles.photos}>
              <Image src="/media/export-packing.webp" width={1440} height={810} sizes="(max-width: 860px) 90vw, 600px"
                alt={tr ? 'Unex un paketleme hattı' : 'Unex flour packing line'} />
              <Image src="/media/fabrika-degirmen-1600.webp" width={640} height={420} sizes="(max-width: 860px) 40vw, 280px"
                alt={tr ? 'Unex değirmeninde üretim' : 'Production at the Unex flour mill'} />
            </Reveal>
            <Reveal className={styles.copy}>
              <p className="ph-label">{tr ? 'Uluslararası ticaret' : 'International trade'}</p>
              <h2 className="ph-h2" id="export-partnership">{tr ? 'Üretimden ' : 'From milling '}<em>{tr ? 'sevkiyata' : 'to shipment'}</em></h2>
              <p>{tr
                ? 'Hem alıcı hem de tedarikçi olarak edindiğimiz deneyimi ihracat ortaklarımızla paylaşıyoruz. Her sevkiyatta aynı reçeteyi ve ürün performansını korumayı hedefliyoruz.'
                : 'We share our experience as both a buyer and a supplier with our export partners. We aim to keep flour formulation and performance consistent across shipments.'}</p>
              <Link href={contactHref} className="ph-link">{tr ? 'İhracat ekibine yazın' : 'Contact us about exports'} <ArrowRight size={17} aria-hidden="true" /></Link>
            </Reveal>
          </div>
          <Reveal>
            <dl className={styles.logistics}>
              {logistics[lang].map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}
            </dl>
          </Reveal>
          <div className={styles.range}>
            <h2 className="ph-h2">{tr ? 'İhracat ürünlerimiz' : 'Our export range'}</h2>
            <Link className="ph-link" href={tr ? '/katalog' : '/en/catalog'}>{tr ? 'Kataloğu inceleyin' : 'View the catalog'} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <QualityProductShowcase lang={lang} />
          <div className={styles.range}>
            <h2 className="ph-h2">{tr ? 'Sertifikalar' : 'Certifications'}</h2>
            <Link href={qualityHref} className="ph-link">{nav.quality} <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <Reveal className={styles.strip}><CertificateList lang={lang} /></Reveal>
          <Reveal className={`ph-cta ${styles.contact}`}>
            <h2 className="ph-cta-title">{tr ? 'Buğday unu ihtiyacınızı ' : 'Let’s discuss '}<em>{tr ? 'konuşalım.' : 'your flour requirements.'}</em></h2>
            <div className={styles.actions}>
              <ExportQuote lang={lang} />
              <Link href={meetingHref(lang)} className="ph-btn ph-btn-ghost">{premiumContent[lang].nav.meeting}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
