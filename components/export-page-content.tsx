import Image from 'next/image';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/motion-primitives';
import { translations, type Lang } from '@/lib/translations';

/* İhracat sayfası (TR + EN ortak gövde): hero, iki paragraf, sertifika şeridi.
   Metin `exportPage` anahtarlarından, sertifika metinleri Kalitemiz
   anahtarlarından gelir. İstatistik bandı (Hakkımızda'da) ve departman iletişim
   satırı (İletişim'de) kullanıcı kararıyla bu sayfadan kaldırıldı. */
export function ExportPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].exportPage;
  const q = translations[lang].quality;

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
        overlayImage="/export-network-map-transparent.png"
        overlayBlend="normal"
      />

      <section className="section-padding export-copy">
        <div className="container">
          <Reveal>
            <div className="body-copy export-body">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="statement-certs export-certs">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{q.certsEyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="cert-badges-image">
              <Image src="/certifications-badges-white.png" alt={q.certsAlt} width={1151} height={180} />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
