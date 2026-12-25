import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/motion-primitives';
import { Stats } from '@/components/stats';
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
        eyebrow={about.eyebrow}
        title={<>{about.title} <em>{about.titleEm}</em></>}
        text={about.text}
        image="/media/fabrika.webp"
        imageClassName={styles.heroPhoto}
        unoptimizedImage
        action={<a className="ph-btn ph-btn-gold" href="#about-story">{routes.story}<ArrowDown size={18} aria-hidden /></a>}
      />

      <section id="about-story" className={styles.story} aria-labelledby="about-story-title">
        <div className={`container ${styles.storyGrid}`}>
          <Reveal className={styles.storyCopy}>
            <p className="ph-label">{about.sectionEyebrow}</p>
            <h2 id="about-story-title" className="ph-h2">{about.sectionTitle} <em>{about.sectionTitleEm}</em></h2>
            <p>{about.p1}</p>
            <p>{about.p2}</p>
            <div className={styles.storyLinks}>
              <Link href={routes.quality} className="ph-link">{t.nav.quality}<ArrowRight size={17} aria-hidden /></Link>
              <Link href={routes.export} className="ph-link">{t.nav.export}<ArrowRight size={17} aria-hidden /></Link>
            </div>
          </Reveal>
          <Reveal className={styles.photo}>
            <Image src="/media/hakkimizda-tesis.webp" width={1150} height={920} sizes="(max-width: 800px) 92vw, 520px"
              alt={lang === 'tr' ? 'Unex Gıda buğday siloları ve değirmeni' : 'Unex Gıda wheat silos and mill'} />
          </Reveal>
        </div>
      </section>

      <div className={styles.figures}>
        <Stats lang={lang} />
      </div>

      <section className={styles.team} aria-labelledby="about-team-title">
        <Reveal className="container">
          <h2 id="about-team-title" className="ph-h2">{lang === 'tr' ? 'Unex' : 'The Unex'} <em>{lang === 'tr' ? 'ekibi' : 'team'}</em></h2>
          <div className={styles.photo}>
            <Image src="/team-photo.jpg" width={2400} height={1183} sizes="(max-width: 1020px) 92vw, 960px"
              alt={lang === 'tr' ? 'Unex Gıda çalışanları tesisin girişinde' : 'Unex Gıda employees at the entrance of the mill'} />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
