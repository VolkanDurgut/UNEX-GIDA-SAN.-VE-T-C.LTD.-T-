import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { ExportQuote } from './export-quote';
import { ProductionJourney } from './production-journey';
import { QualityProductShowcase } from './quality-product-showcase';
import s from './plant-tour.module.css';

export function PlantTour({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = translations[lang];

  return (
    <main className={s.tour} lang={lang}>
      <ProductionJourney lang={lang} />
      <section className={s.range} aria-labelledby="range-title">
        <div className={s.rangeHead}>
          <h2 id="range-title">{t.products.title}</h2>
          <Link href={en ? '/en/products' : '/urunlerimiz'} className="ph-link">{t.home.products.cta} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
        <QualityProductShowcase lang={lang} studio />
      </section>
      <section className={s.end}>
        <Image src="/export-network-map-transparent.png" width={980} height={570} alt="" />
        <div>
          <p className={s.tag}>{en ? 'Export' : 'İhracat'}</p>
          <h2>{en ? 'From our mill' : 'Değirmenden'} <em>{en ? 'to the world' : 'dünyaya'}</em></h2>
          <p>{en
            ? 'Tell us the product, quantity and destination port so our export team can review your request.'
            : 'Ürün, miktar ve teslimat limanını paylaşın. İhracat ekibimiz talebinizi değerlendirsin.'}</p>
          <div className={s.actions}>
            <ExportQuote lang={lang} />
            <Link className="ph-btn ph-btn-ghost" href={en ? '/en/export' : '/ihracat'}>{en ? 'Export' : 'İhracat'} <ArrowUpRight size={18} aria-hidden /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
