import { Download, FileText, HardDrive, Globe2 } from 'lucide-react';
import { Reveal } from './motion-primitives';
import { CatalogFlipbook } from './catalog-flipbook';
import { translations, type Lang } from '@/lib/translations';

/**
 * Katalog sayfasının "İndirme Merkezi" bölümü: solda kataloğun gerçek
 * 11 sayfasını baştan sona çevirerek okutan bir e-katalog/flipbook
 * okuyucu (bkz. catalog-flipbook.tsx), sağda ise gerçek indirme
 * linkine sahip bilgi paneli (metin ve PDF içeriği değişmedi).
 *
 * Bu bölüm artık `.container`'ın (max 1180px) İÇİNDE değil, kendi
 * sayfasında (`app/katalog/page.tsx`, `app/en/catalog/page.tsx`) doğrudan
 * tam genişlikte render ediliyor — ekranı yaklaşık iki eşit yarıya bölen
 * bir ızgara (bkz. globals.css `.catalog-showcase`), böylece dijital
 * katalog okuyucu, kullanıcının istediği gibi ekranın gerçek yarısı
 * kadar yer kaplıyor (önceden dar, ortalanmış bir sütuna sıkışmıştı).
 */
export function CatalogShowcase({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].catalog;
  return (
    <div className="catalog-showcase">
      <CatalogFlipbook lang={lang} />
      <Reveal direction="right" delay={0.1} className="catalog-showcase-info">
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