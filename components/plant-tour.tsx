import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { qualityPolicy } from '@/lib/quality-policy';
import { CertificateGallery } from './certificate-gallery';
import { Reveal } from './motion-primitives';
import { QualityCover } from './quality-cover';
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
      { period: 'Daily', value: '700', unit: 'metric tons', label: 'Production capacity', image: '/media/fabrika-degirmen-1600.webp', alt: 'Rows of roller mills in the Unex Gıda milling hall' },
      { value: '65,000', unit: 'metric tons', label: 'Wheat and product storage', image: '/media/depolama-silolar.webp', alt: 'Unex Gıda wheat silos' },
    ],
  },
};

/** Üretim ve Kalite: tane perdesi ve laboratuvar kapağıyla açılır, politika metniyle sürer; kapasite ve belgelerle sürer. Fabrika turu ayrı sayfadadır (`/fabrika-turu`). */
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
        <p>{policy.intro}</p>
        <ul>
          {policy.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>{policy.closing}</p>
      </section>
      <section className={s.capacity} aria-label={title}>
        {cards.map(({ period, value, unit, label, image, alt }) => (
          <figure key={label}>
            <Image src={image} alt={alt} fill sizes="(max-width: 700px) 92vw, 560px" />
            <figcaption>
              {period && <span>{period}</span>}
              <strong>{value} <small>{unit}</small></strong>
              <span>{label}</span>
            </figcaption>
          </figure>
        ))}
      </section>
      <section className={s.certificates} id="belgeler" aria-labelledby="certificates-title">
        <Reveal>
          <h2 id="certificates-title">{lang === 'en' ? 'Quality' : 'Kalite'} <em>{lang === 'en' ? 'Certificates' : 'Belgeleri'}</em></h2>
        </Reveal>
        <CertificateGallery lang={lang} />
      </section>
    </main>
  );
}
