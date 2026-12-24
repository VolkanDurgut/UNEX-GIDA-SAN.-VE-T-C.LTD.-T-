import { Download, FileText, Globe2, HardDrive } from 'lucide-react';
import { Reveal } from './motion-primitives';
import { CatalogFlipbook } from './catalog-flipbook';
import { translations, type Lang } from '@/lib/translations';
import styles from './catalog-page.module.css';

export function CatalogShowcase({ lang }: { lang: Lang }) {
  const t = translations[lang].catalog;

  return (
    <div className={styles.showcase}>
      <Reveal className={styles.info}>
        <p className="ph-label">{t.downloadEyebrow}</p>
        <h2 className="ph-h2" id="catalog-title">
          {t.downloadTitle} <em>{t.downloadTitleEm}</em>
        </h2>
        <p className={styles.description}>{t.downloadText}</p>
        <ul className={styles.metadata}>
          <li><FileText size={16} aria-hidden="true" /> {t.pages}</li>
          <li><HardDrive size={16} aria-hidden="true" /> {t.size}</li>
          <li><Globe2 size={16} aria-hidden="true" /> {t.languages}</li>
        </ul>
        <a href="/unex-gida-katalog.pdf" download className="ph-btn ph-btn-gold">
          {t.cta} <Download size={17} aria-hidden="true" />
        </a>
      </Reveal>
      <div className={styles.reader}>
        <CatalogFlipbook lang={lang} />
      </div>
    </div>
  );
}
