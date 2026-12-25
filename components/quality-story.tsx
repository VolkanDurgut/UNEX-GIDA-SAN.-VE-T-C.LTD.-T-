import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { premiumContent } from '@/lib/premium-content';
import type { Lang } from '@/lib/translations';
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

// Adlar ve sürümler güncel belgelerden alındı (ISO: 12.09.2027, Helal: 26.01.2028'e kadar geçerli).
const certificates = [
  { name: 'ISO 9001', edition: '2015', tr: 'Kalite Yönetimi', en: 'Quality Management' },
  { name: 'ISO 22000', edition: '2018', tr: 'Gıda Güvenliği', en: 'Food Safety' },
  { name: 'ISO 14001', edition: '2015', tr: 'Çevre Yönetimi', en: 'Environmental Management' },
  { name: 'ISO 10002', edition: '2018', tr: 'Müşteri Memnuniyeti', en: 'Customer Satisfaction' },
  { name: { tr: 'Helal', en: 'Halal' }, edition: 'OIC/SMIIC 1', tr: 'Uygunluk Belgesi', en: 'Certificate of Compliance' },
];

export function QualityStory({ lang, href }: { lang: Lang; href: string }) {
  const en = lang === 'en';
  const quality = premiumContent[lang].quality;
  return (
    <section id="quality" aria-labelledby="quality-title" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.text}>
          <span>{en ? 'Our laboratory' : 'Laboratuvarımız'}</span>
          <h2 id="quality-title">{en ? 'Quality' : 'Kalite,'}
            <strong>{en ? 'At Every Stage.' : 'Her Aşamada.'}</strong>
          </h2>
          <p>{en
            ? 'From wheat to flour, our production and quality control standards help bakers achieve consistent results across batches.'
            : 'Buğdaydan una uzanan süreçte, her partide aynı sonucu alabilmeniz için üretim ve kalite kontrol standartlarımızı birlikte uyguluyoruz.'}</p>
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
      <ul className={styles.certificates} aria-label={en ? 'Certifications' : 'Sertifikalar'}>
        {certificates.map(({ name, edition, tr, en: label }) => (
          <li key={edition + tr}>
            <strong>{typeof name === 'string' ? name : name[lang]}</strong>
            <span>{en ? label : tr}</span>
            <small>{edition}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
