import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HeroPullback } from '@/components/hero-pullback';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/motion-primitives';
import { translations, type Lang } from '@/lib/translations';
import styles from './premium-about.module.css';

const links = {
  tr: { story: 'Unex’i tanıyın', quality: '/uretim#kalite', export: '/ihracat' },
  en: { story: 'Get to know Unex', quality: '/en/production#kalite', export: '/en/export' },
};

export function PremiumAbout({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const about = t.about;
  const routes = links[lang];

  return (
    <main className={`page-main ${styles.page}`}>
      <PageHero
        title={<>{about.title} <em>{about.titleEm}</em></>}
        text={about.text}
        image="/media/fabrika.webp"
        imageClassName={styles.heroPhoto}
        unoptimizedImage
        action={<a className="ph-btn ph-btn-gold" href="#about-story">{routes.story}<ArrowDown size={18} aria-hidden /></a>}
      />

      {/* Odak: fotoğraftaki Unex logosu */}
      <HeroPullback focus={[.485, .403]} />

      <section id="about-story" className={styles.story} aria-labelledby="about-story-title">
        <Reveal className="container">
          <h2 id="about-story-title">{about.sectionTitle} <em>{about.sectionTitleEm}</em></h2>
          <p>{about.intro}</p>
          {about.topics.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          <div className={styles.storyLinks}>
            <Link href={routes.quality} className="ph-link">{t.nav.quality}<ArrowRight size={17} aria-hidden /></Link>
            <Link href={routes.export} className="ph-link">{t.nav.export}<ArrowRight size={17} aria-hidden /></Link>
          </div>
        </Reveal>
      </section>

      <section className={styles.purpose} aria-label={`${about.missionTitle}, ${about.visionTitle}`}>
        <Reveal className={`container ${styles.purposeGrid}`}>
          <div>
            <h2>{about.missionTitle}</h2>
            <p>{about.mission}</p>
          </div>
          <div>
            <h2>{about.visionTitle}</h2>
            <p>{about.vision}</p>
          </div>
        </Reveal>
      </section>

      <section className={styles.team} aria-labelledby="about-team-title">
        <Reveal className="container">
          <h2 id="about-team-title">{lang === 'tr' ? 'Unex' : 'The Unex'} <em>{lang === 'tr' ? 'ekibi' : 'team'}</em></h2>
          <div className={styles.photo}>
            <Image src="/team-photo.jpg" width={2400} height={1183} sizes="(max-width: 1300px) 92vw, 1200px"
              alt={lang === 'tr' ? 'Unex Gıda çalışanları tesisin girişinde' : 'Unex Gıda employees at the entrance of the mill'} />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
