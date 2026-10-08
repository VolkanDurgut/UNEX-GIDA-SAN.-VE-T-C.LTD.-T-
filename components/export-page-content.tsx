import Image from 'next/image';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Stats } from '@/components/stats';
import { FlourDust } from '@/components/flour-dust';
import { Reveal } from '@/components/motion-primitives';
import { translations, type Lang } from '@/lib/translations';

/* İhracat sayfası (TR + EN ortak gövde). Tüm metin `exportPage` anahtarlarından,
   sayılar `Stats` bileşeninden (lib/data.ts), sertifika metinleri Kalitemiz
   anahtarlarından, iletişim bilgileri `contact.departments` (İhracat) ve
   `contact.whatsappHref` kayıtlarından gelir — sayfaya yeni bir gerçek-dünya
   verisi eklenmemiştir. */
export function ExportPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].exportPage;
  const q = translations[lang].quality;
  const c = translations[lang].contact;
  const dept = c.departments[1]; // İhracat / Export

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

      <section className="export-stats-block">
        <FlourDust />
        <Stats lang={lang} />
      </section>

      <section className="section-padding export-contact">
        <div className="container">
          <Reveal>
            <div className="export-contact-head">
              <p className="eyebrow">{t.contactEyebrow}</p>
              <h2>
                {t.contactTitle} <em>{t.contactTitleEm}</em>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="export-contact-list">
              <li>
                <Mail size={20} aria-hidden="true" />
                <span>{t.emailLabel}</span>
                <a href={`mailto:${dept.email}`}>{dept.email}</a>
              </li>
              <li>
                <Phone size={20} aria-hidden="true" />
                <span>{t.phoneLabel}</span>
                <a href={dept.phoneHref}>{dept.phone}</a>
              </li>
              <li>
                <MessageCircle size={20} aria-hidden="true" />
                <span>{c.whatsappLabel}</span>
                <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                  {dept.phone}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
