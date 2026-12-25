import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ClipboardCheck, SprayCan, Users, Wrench } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { PageHero } from './page-hero';
import { CertificateList } from './certificate-list';
import styles from './quality-page.module.css';

const hygieneIcons = [ClipboardCheck, Users, SprayCan, Wrench];

// Kontrol başlıkları UNEX kataloğundan ("Kalite Kontrol ve Laboratuvar").
const laboratory = {
  tr: {
    title: 'Laboratuvarda', accent: 'neyi kontrol ediyoruz?',
    text: 'Ham maddeyi ve bitmiş unu, teknik değerlere ve müşteri gereksinimlerine uygunluk için kontrol ediyoruz.',
    alt: 'Alveograf cihazında hamur testi yapan laboratuvar çalışanı',
    checks: [
      ['Protein analizi', 'Unun hangi uygulamaya uygun olduğunu gösterir.'],
      ['Nişasta analizi', 'Hamurun su tutma ve pişme davranışını etkiler.'],
      ['Kül oranı', 'Unun kepekten ne kadar ayrıldığını gösterir.'],
      ['Nem kontrolü', 'Depolama ve taşıma dayanıklılığını etkiler.'],
      ['Reolojik testler', 'Hamurun direncini ve esnekliğini ölçer.'],
      ['Pişirme performansı', 'Hacmi ve dokuyu son üründe gösterir.'],
      ['Demo üretim', 'Unu, kullanılacağı üründe dener.'],
    ],
  },
  en: {
    title: 'What we check', accent: 'in the laboratory',
    text: 'We check raw materials and finished flour for compliance with technical values and customer requirements.',
    alt: 'Laboratory employee testing dough on an alveograph',
    checks: [
      ['Protein analysis', 'Shows which application the flour suits.'],
      ['Starch analysis', 'Affects how dough holds water and bakes.'],
      ['Ash content', 'Shows how well the flour is separated from the bran.'],
      ['Moisture control', 'Affects stability in storage and transport.'],
      ['Rheological tests', 'Measure the strength and elasticity of the dough.'],
      ['Baking performance', 'Shows volume and texture in the finished product.'],
      ['Demo production', 'Tries the flour in the product it is meant for.'],
    ],
  },
};

export function QualityPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].quality;
  const lab = laboratory[lang];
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
          <div className={styles.lab}>
            <Reveal className={styles.labPhoto}>
              <Image src="/media/laboratuvar-analiz.webp" alt={lab.alt} fill sizes="(max-width: 820px) 92vw, 460px" />
            </Reveal>
            <Reveal>
              <h2 className="ph-h2">{lab.title} <em>{lab.accent}</em></h2>
              <p className={styles.copy}>{lab.text}</p>
              <dl className={styles.checks}>
                {lab.checks.map(([name, note]) => (
                  <div key={name}><dt>{name}</dt><dd>{note}</dd></div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.standards} id="quality-standards" aria-labelledby="quality-certificates-title">
        <div className="container">
          <Reveal className={styles.certificates}>
            <h2 className="ph-h2 ph-h2-light" id="quality-certificates-title">
              {lang === 'tr' ? 'Sertifikalar' : 'Certifications'}
            </h2>
            <CertificateList lang={lang} showValidity />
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
