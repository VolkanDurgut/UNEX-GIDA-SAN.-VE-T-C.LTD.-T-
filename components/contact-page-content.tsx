import { Suspense } from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactDirectionsHref } from '@/lib/contact-location';
import { ContactMapLoader } from './contact-map-loader';
import { ContactTabs } from './contact-tabs';
import { Reveal } from './motion-primitives';
import { PageHero } from './page-hero';
import styles from './contact-page.module.css';

export function ContactPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].contact;

  return (
    <main className="page-main">
      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title}
            <br />
            <em>{t.titleEm}</em>
          </>
        }
        text={t.text}
        video="/iletisim-hero.mp4"
        action={
          <a href="#contact-directory" className="ph-btn ph-btn-gold">
            {t.tabInfo} <ArrowDown size={18} aria-hidden="true" />
          </a>
        }
      />
      <section className={styles.directory} id="contact-directory" aria-labelledby="contact-directory-title">
        <div className="container">
          <Reveal className={styles.directoryIntro}>
            <h2 className="ph-h2" id="contact-directory-title">{translations[lang].nav.contact}</h2>
          </Reveal>
        </div>
        <Suspense fallback={null}>
          <ContactTabs lang={lang} />
        </Suspense>
      </section>
      <section className={styles.location} id="contact-location" aria-labelledby="contact-location-title">
        <div className={`container ${styles.locationGrid}`}>
          <Reveal>
            <p className="ph-label ph-label-light">{t.mapEyebrow}</p>
            <h2 className="ph-h2 ph-h2-light" id="contact-location-title">{t.mapTitle}</h2>
            <address>
              <MapPin size={20} aria-hidden="true" />
              {t.address}
            </address>
            <a href={contactDirectionsHref} target="_blank" rel="noopener noreferrer" className="ph-btn ph-btn-ghost">
              {lang === 'tr' ? 'Yol tarifi alın' : 'Get directions'}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Reveal>
          <ContactMapLoader />
        </div>
      </section>
    </main>
  );
}
