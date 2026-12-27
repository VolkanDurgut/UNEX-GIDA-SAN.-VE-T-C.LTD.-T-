import { Download, FileText, Globe2, HardDrive } from 'lucide-react';
import { CATALOG_PDF } from '@/lib/catalog-pages';
import { translations, type Lang } from '@/lib/translations';
import { CatalogLeporello } from './catalog-leporello';
import { Reveal } from './motion-primitives';
import styles from './catalog-page.module.css';

export function CatalogPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].catalog;

  return (
    <main>
      <CatalogLeporello lang={lang} />
      <section className={styles.closing} aria-labelledby="catalog-title">
        <Reveal>
          <h2 id="catalog-title">{t.downloadTitle} <em>{t.downloadTitleEm}</em></h2>
          <p>{t.downloadText}</p>
          <ul>
            <li><FileText size={17} aria-hidden="true" /> {t.pages}</li>
            <li><HardDrive size={17} aria-hidden="true" /> {t.size}</li>
            <li><Globe2 size={17} aria-hidden="true" /> {t.languages}</li>
          </ul>
          <a href={CATALOG_PDF} download className="ph-btn ph-btn-gold">{t.cta} <Download size={17} aria-hidden="true" /></a>
        </Reveal>
      </section>
    </main>
  );
}
