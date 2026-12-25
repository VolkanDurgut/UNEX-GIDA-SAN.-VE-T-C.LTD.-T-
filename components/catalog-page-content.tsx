import { ArrowDown } from 'lucide-react';
import { PageHero } from './page-hero';
import { CatalogShowcase } from './catalog-showcase';
import { translations, type Lang } from '@/lib/translations';
import styles from './catalog-page.module.css';

export function CatalogPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].catalog;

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
        image="/team-photo.jpg"
        action={
          <a className="ph-btn ph-btn-gold" href="#catalog-reader">
            {lang === 'tr' ? 'Kataloğu inceleyin' : 'View the catalog'}
            <ArrowDown aria-hidden="true" size={18} />
          </a>
        }
      />
      <section className={styles.section} id="catalog-reader" aria-labelledby="catalog-title">
        <CatalogShowcase lang={lang} />
      </section>
    </main>
  );
}
