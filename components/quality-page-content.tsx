import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ClipboardCheck, SprayCan, Users, Wrench } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { PageHero } from './page-hero';
import { QualityProductShowcase } from './quality-product-showcase';
import styles from './quality-page.module.css';

const hygieneIcons = [ClipboardCheck, Users, SprayCan, Wrench];

export function QualityPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].quality;
  const contactHref = lang === 'tr' ? '/iletisim?form=message' : '/en/contact?form=message';

  return (
    <main className={`page-main ${styles.page}`}>
      <PageHero
        eyebrow={t.eyebrow}
        title={<>{t.title}<br /><em>{t.titleEm}</em></>}
        text={t.text}
        image="/quality-lab.jpg"
        imageClassName={styles.heroImage}
        action={
          <a className="ph-btn ph-btn-gold" href="#quality-standards">
            {lang === 'tr' ? 'Kalite standartlarımız' : 'Our quality standards'}
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        }
      />

      <section className={styles.section} aria-labelledby="quality-partnership-title">
        <div className="container">
          <div className={styles.split}>
            <Reveal>
              <p className="ph-label">{t.partnershipEyebrow}</p>
              <h2 className="ph-h2" id="quality-partnership-title">
                {t.partnershipTitle} <em>{t.partnershipTitleEm}</em>
              </h2>
            </Reveal>
            <Reveal className={styles.copy}>
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </Reveal>
          </div>
          <QualityProductShowcase lang={lang} />
        </div>
      </section>

      <section className={styles.standards} id="quality-standards" aria-labelledby="quality-certificates-title">
        <div className="container">
          <Reveal className={styles.certificates}>
            <div>
              <h2 className="ph-h2" id="quality-certificates-title">
                {lang === 'tr' ? 'Sertifikalar' : 'Certifications'}
              </h2>
              <p className={styles.copy}>{t.certsNote}</p>
            </div>
            <div className={styles.badges}>
              <Image src="/certifications-badges-white.png" alt={t.certsAlt} width={1151} height={180} />
            </div>
          </Reveal>

          <div className={`${styles.hygiene} ${styles.split}`}>
            <Reveal>
              <p className="ph-label ph-label-light">{t.hygieneEyebrow}</p>
              <h2 className="ph-h2 ph-h2-light">{t.hygieneTitle} <em>{t.hygieneTitleEm}</em></h2>
              <p className={styles.copy}>{t.hygieneText}</p>
              <ul className={styles.checklist}>
                {t.hygieneItems.map((item, index) => {
                  const Icon = hygieneIcons[index];
                  return <li key={item}><Icon size={20} aria-hidden="true" />{item}</li>;
                })}
              </ul>
            </Reveal>
            <Reveal className={styles.facility}>
              <Image src="/hygiene-facility.jpg" alt={t.hygienePhotoAlt} fill sizes="(max-width: 820px) 92vw, 580px" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="quality-closing-title">
        <Reveal className={`container ${styles.closing}`}>
          <h2 className="ph-h2" id="quality-closing-title">
            {t.statementTitle}<br /><em>{t.statementTitleEm}</em>
          </h2>
          <Link href={contactHref} className="ph-btn ph-btn-gold">
            {t.statementCta} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
