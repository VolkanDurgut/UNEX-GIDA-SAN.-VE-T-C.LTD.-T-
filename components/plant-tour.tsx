import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { qualityPolicy } from '@/lib/quality-policy';
import { QualityCover } from './quality-cover';
import { QualityPrinciples } from './quality-principles';
import { RollingText } from './rolling-text';
import { Prose, TextReveal } from './text-reveal';
import s from './plant-tour.module.css';

// Kaynak: UNEX kataloğu, "Üretim Tesisimiz" (25.12.2026'da güncel olduğu doğrulandı).
const capacity = {
  tr: {
    title: 'Kapasite',
    cards: [
      { period: 'Günlük', value: '700', unit: 'ton', label: 'Üretim kapasitesi', image: '/media/fabrika-turu/vals.webp', alt: 'Unex Gıda değirmen salonunda sıralı vals makineleri' },
      { value: '65.000', unit: 'ton', label: 'Buğday ve ürün depolama', image: '/media/uretim/silolar.webp', alt: 'Unex Gıda buğday siloları' },
    ],
  },
  en: {
    title: 'Capacity',
    cards: [
      { period: 'Daily', value: '700', unit: 'metric tons', label: 'Production capacity', image: '/media/fabrika-turu/vals.webp', alt: 'Rows of roller mills in the Unex Gıda milling hall' },
      { value: '65,000', unit: 'metric tons', label: 'Wheat and product storage', image: '/media/uretim/silolar.webp', alt: 'Unex Gıda wheat silos' },
    ],
  },
};

/** Üretim ve Kalite: tane perdesi ve laboratuvar kapağıyla açılır, politikanın dört ilkesi, ilgili belgeler ve kapasiteyle sürer. Fabrika turu ayrı sayfadadır (`/fabrika-turu`). */
export function PlantTour({ lang }: { lang: Lang }) {
  const policy = qualityPolicy[lang];
  const { title, cards } = capacity[lang];

  return (
    <main className={s.tour} lang={lang}>
      <QualityCover>
        <h1 className="ph-hero-title">{policy.title} <em>{policy.accent}</em></h1>
        <a href="#politika" className="ph-btn ph-btn-gold">
          {lang === 'en' ? 'Read our policy' : 'Politikamızı okuyun'} <ArrowDown size={18} aria-hidden="true" />
        </a>
      </QualityCover>
      <section className={s.policy} id="politika" aria-label={`${policy.title} ${policy.accent}`}>
        <TextReveal><p><Prose>{policy.intro}</Prose></p></TextReveal>
      </section>
      <QualityPrinciples lang={lang} />
      <TextReveal className={s.pledge}><p><Prose>{policy.closing}</Prose></p></TextReveal>
      <section className={s.capacity} aria-label={title}>
        {cards.map(({ period, value, unit, label, image, alt }) => (
          <figure key={label}>
            <Image src={image} alt={alt} fill quality={88} sizes="(max-width: 900px) max(100vw, 114vh), max(50vw, 156vh)" />
            <figcaption>
              {period && <span>{period}</span>}
              <strong><RollingText value={value} /> <small>{unit}</small></strong>
              <span>{label}</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
