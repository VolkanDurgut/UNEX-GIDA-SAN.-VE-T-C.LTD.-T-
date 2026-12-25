import Image from 'next/image';
import type { Lang } from '@/lib/translations';
import { qualityPolicy } from '@/lib/quality-policy';
import { CertificateGallery } from './certificate-gallery';
import { ProductionJourney } from './production-journey';
import { SlideIn } from './slide-in';
import s from './plant-tour.module.css';

// Kaynak: UNEX kataloğu, "Üretim Tesisimiz" (25.12.2026'da güncel olduğu doğrulandı).
const capacity = {
  tr: {
    title: 'Kapasite',
    cards: [
      { period: 'Günlük', value: '700', unit: 'ton', label: 'Üretim kapasitesi', image: '/media/fabrika-degirmen-1600.webp', alt: 'Unex Gıda değirmen salonunda sıralı vals makineleri' },
      { value: '65.000', unit: 'ton', label: 'Buğday ve ürün depolama', image: '/media/depolama-silolar.webp', alt: 'Unex Gıda buğday siloları' },
    ],
  },
  en: {
    title: 'Capacity',
    cards: [
      { period: 'Daily', value: '700', unit: 'tons', label: 'Production capacity', image: '/media/fabrika-degirmen-1600.webp', alt: 'Rows of roller mills in the Unex Gıda milling hall' },
      { value: '65,000', unit: 'tons', label: 'Wheat and product storage', image: '/media/depolama-silolar.webp', alt: 'Unex Gıda wheat silos' },
    ],
  },
};

/** Üretim ve Kalite: tesis yolculuğu, politika metni, kapasite ve belgeler. */
export function PlantTour({ lang }: { lang: Lang }) {
  const policy = qualityPolicy[lang];
  const { title, cards } = capacity[lang];

  return (
    <main className={s.tour} lang={lang}>
      <ProductionJourney lang={lang} />
      <section className={s.policy} id="kalite" aria-labelledby="policy-title">
        <h2 id="policy-title">
          <SlideIn as="span" from="left">{policy.title}</SlideIn>{' '}
          <SlideIn as="span" from="right"><em>{policy.accent}</em></SlideIn>
        </h2>
        <SlideIn as="p" from="up">{policy.intro}</SlideIn>
        <ul>
          {policy.items.map((item, i) => <SlideIn as="li" from={i % 2 ? 'right' : 'left'} key={item}>{item}</SlideIn>)}
        </ul>
        <SlideIn as="p" from="up">{policy.closing}</SlideIn>
      </section>
      <section className={s.capacity} aria-label={title}>
        {cards.map(({ period, value, unit, label, image, alt }, i) => (
          <SlideIn as="figure" from={i ? 'right' : 'left'} key={label}>
            <Image src={image} alt={alt} fill sizes="(max-width: 700px) 92vw, 560px" />
            <figcaption>
              {period && <span>{period}</span>}
              <strong>{value} <small>{unit}</small></strong>
              <span>{label}</span>
            </figcaption>
          </SlideIn>
        ))}
      </section>
      <section className={s.certificates} id="belgeler" aria-labelledby="certificates-title">
        <h2 id="certificates-title">
          <SlideIn as="span" from="left">{lang === 'en' ? 'Quality' : 'Kalite'}</SlideIn>{' '}
          <SlideIn as="span" from="right"><em>{lang === 'en' ? 'Certificates' : 'Belgeleri'}</em></SlideIn>
        </h2>
        <CertificateGallery lang={lang} />
      </section>
    </main>
  );
}
