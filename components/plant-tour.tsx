import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { ExportQuote } from './export-quote';
import { ProductionJourney } from './production-journey';
import s from './plant-tour.module.css';

// Kaynak: UNEX kataloğu, "Üretim Tesisimiz" (25.12.2026'da güncel olduğu doğrulandı).
const facility = {
  tr: {
    title: 'Tesisin', accent: 'kapasitesi',
    figures: [
      { value: '700', unit: 'ton/gün', label: 'Üretim kapasitesi' },
      { value: '65.000', unit: 'ton', label: 'Buğday ve ürün depolama' },
    ],
    systems: ['Tam otomatik öğütme hatları', 'Buğday temizleme ve tavlama sistemleri', 'Otomatik paketleme ve paletleme'],
    alt: 'Unex Gıda değirmeninde un hatları ve dağıtım boruları',
  },
  en: {
    title: 'The capacity', accent: 'of our mill',
    figures: [
      { value: '700', unit: 'tons/day', label: 'Production capacity' },
      { value: '65,000', unit: 'tons', label: 'Wheat and product storage' },
    ],
    systems: ['Fully automated milling lines', 'Wheat cleaning and tempering systems', 'Automated packing and palletizing'],
    alt: 'Flour lines and distribution pipes in the Unex Gıda mill',
  },
};

export function PlantTour({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const f = facility[lang];

  return (
    <main className={s.tour} lang={lang}>
      <ProductionJourney lang={lang} />
      <section className={s.capacity} aria-labelledby="capacity-title">
        <div className={s.photo}>
          <Image src="/media/library/milling/gv14-hopper.webp" alt={f.alt} fill sizes="(max-width: 850px) 92vw, 48vw" />
        </div>
        <div>
          <h2 id="capacity-title">{f.title} <em>{f.accent}</em></h2>
          <dl className={s.figures}>
            {f.figures.map(({ value, unit, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value} <small>{unit}</small></dd>
              </div>
            ))}
          </dl>
          <ul className={s.systems}>
            {f.systems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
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
