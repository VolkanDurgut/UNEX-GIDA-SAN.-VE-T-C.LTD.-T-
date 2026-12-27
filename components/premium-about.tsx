import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AboutCover } from '@/components/about-cover';
import { AboutPurpose } from '@/components/about-purpose';
import { AboutStory } from '@/components/about-story';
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
    <main className={styles.page}>
      <AboutCover
        photoAlt={lang === 'tr' ? 'Unex Gıda çalışanları tesisin girişinde' : 'Unex Gıda employees at the entrance of the mill'}
        teamTitle={<>{lang === 'tr' ? 'Unex' : 'The Unex'} <em>{lang === 'tr' ? 'ekibi' : 'team'}</em></>}
      >
        <h1 className="ph-hero-title">{about.title} <em>{about.titleEm}</em></h1>
        <p>{about.text}</p>
        <a className="ph-btn" href="#about-story">{routes.story}<ArrowDown size={18} aria-hidden /></a>
      </AboutCover>

      <AboutStory lang={lang}>
        <Link href={routes.quality} className="ph-link">{t.nav.quality}<ArrowRight size={17} aria-hidden /></Link>
        <Link href={routes.export} className="ph-link">{t.nav.export}<ArrowRight size={17} aria-hidden /></Link>
      </AboutStory>
      <AboutPurpose lang={lang} />
    </main>
  );
}
