import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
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
    alt: 'Unex Gıda değirmeni ve buğday siloları',
  },
  en: {
    title: 'The capacity', accent: 'of our mill',
    figures: [
      { value: '700', unit: 'tons/day', label: 'Production capacity' },
      { value: '65,000', unit: 'tons', label: 'Wheat and product storage' },
    ],
    systems: ['Fully automated milling lines', 'Wheat cleaning and tempering systems', 'Automated packing and palletizing'],
    alt: 'The Unex Gıda mill and its wheat silos',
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
          <Image src="/media/fabrika.webp" alt={f.alt} fill sizes="(max-width: 850px) 92vw, 48vw" />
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
      <section className={s.visit} aria-labelledby="visit-title">
        <Image src="/media/library/factory/gv10-facade.webp" alt="" fill sizes="100vw" />
        <div>
          <h2 id="visit-title">{en ? 'See the mill' : 'Tesisi yerinde'} <em>{en ? 'in person' : 'görün'}</em></h2>
          <p>{en ? 'Unex welcomes its business partners to its mill in Tekirdağ.' : 'Unex, iş ortaklarını Tekirdağ’daki tesisinde ağırlar.'}</p>
          <Link className="ph-btn ph-btn-gold" href={en ? '/en/contact?form=message' : '/iletisim?form=message'}>{en ? 'Contact Us' : 'Bize Ulaşın'} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
      </section>
    </main>
  );
}
