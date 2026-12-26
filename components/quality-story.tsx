import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { premiumContent } from '@/lib/premium-content';
import type { Lang } from '@/lib/translations';
import { CertificateGallery } from './certificate-gallery';
import styles from './quality-story.module.css';

// Outlines in the original 2400 × 1160 laboratory photograph.
const equipment = [
  {
    id: 'screen',
    viewBox: '1598 464 141 171',
    outline: 'M1639 470L1714 469V531H1687V539L1701 545H1733V620L1717 630L1605 625V585H1652V561H1622V546H1653L1673 538V532H1639Z',
  },
  {
    id: 'bench',
    viewBox: '312 600 202 142',
    outline: 'M316 610L456 603L453 617L467 619L460 629L475 630L485 636L490 650L503 654L497 667L510 702V724L362 738L331 734V659L327 637L365 634L360 626L317 627Z',
  },
];

export function QualityStory({ lang, href }: { lang: Lang; href: string }) {
  const en = lang === 'en';
  const quality = premiumContent[lang].quality;
  return (
    <section id="quality" aria-labelledby="quality-title" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.text}>
          <span>{en ? 'Laboratory' : 'Laboratuvar'}</span>
          <h2 id="quality-title">{en ? 'Quality' : 'Kalite,'}
            <strong>{en ? 'At Every Stage.' : 'Her Aşamada.'}</strong>
          </h2>
          <p>{en
            ? 'Unex does not leave quality to the end of the process. Its in-house laboratory checks both the raw material and the finished flour.'
            : 'Unex, kaliteyi sürecin sonuna bırakmaz. Tesis içi laboratuvar hem ham maddeyi hem bitmiş unu kontrol eder.'}</p>
          <Link href={href}>{quality.cta}<ArrowRight aria-hidden size={19} /></Link>
        </div>
        <div className={styles.scene}>
          <div className={styles.room}>
            <Image src="/quality-lab.jpg" alt={quality.photoAlt} fill sizes="(max-width: 850px) 90vw, 48vw" />
          </div>
          {equipment.map(({ id, viewBox, outline }) => (
            <div key={id} className={styles[id]} aria-hidden="true">
              <svg viewBox={viewBox} focusable="false">
                <defs><clipPath id={`lab-${id}`}><path d={outline} /></clipPath></defs>
                <image href="/quality-lab.jpg" width="2400" height="1160" clipPath={`url(#lab-${id})`} />
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.strip}><CertificateGallery lang={lang} /></div>
    </section>
  );
}
