import { Download, FileText, HardDrive, Globe2 } from 'lucide-react';
import { Reveal } from './motion-primitives';
import { CatalogCardCarousel } from './catalog-card-carousel';
import { translations, type Lang } from '@/lib/translations';

/**
 * Katalog sayfasının "İndirme Merkezi" bölümü: kataloğun kendi gerçek
 * 4 sayfasından oluşan, kademeli ve hafif sağa yatık, "havada asılı"
 * hissi veren bir kompozisyon (lojistik, buğday tecrübesi, ürün
 * portföyü, sertifikalar) — kartlar döngüsel olarak yer değiştiriyor —
 * ile birlikte, gerçek indirme linkine sahip zengin bir bilgi paneli.
 */
export function CatalogShowcase({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].catalog;
  return (
    <div className="catalog-showcase">
      <CatalogCardCarousel lang={lang} />
      <Reveal direction="right" delay={0.1}>
        <div className="catalog-info">
          <p className="eyebrow">{t.downloadEyebrow}</p>
          <h2>
            {t.downloadTitle} <em>{t.downloadTitleEm}</em>
          </h2>
          <div className="body-copy">
            <p>{t.downloadText}</p>
          </div>
          <div className="catalog-meta">
            <span>
              <FileText size={16} /> {t.pages}
            </span>
            <span>
              <HardDrive size={16} /> {t.size}
            </span>
            <span>
              <Globe2 size={16} /> {t.languages}
            </span>
          </div>
          <a href="/unex-gida-katalog.pdf" download className="button button-gold">
            {t.cta} <Download size={16} />
          </a>
        </div>
      </Reveal>
    </div>
  );
}