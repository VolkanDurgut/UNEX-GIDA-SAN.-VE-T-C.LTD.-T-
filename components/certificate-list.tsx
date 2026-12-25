import { certificates } from '@/lib/data';
import type { Lang } from '@/lib/translations';
import styles from './certificate-list.module.css';

/** Belge şeridi: ana sayfa, Kalitemiz (geçerlilik tarihiyle) ve İhracat. */
export function CertificateList({ lang, showValidity = false }: { lang: Lang; showValidity?: boolean }) {
  const en = lang === 'en';
  const date = new Intl.DateTimeFormat(en ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <ul className={styles.list} aria-label={en ? 'Certifications' : 'Sertifikalar'}>
      {certificates.map(({ name, edition, label, valid }) => (
        <li key={edition + label.en}>
          <strong>{name[lang]}</strong>
          <span>{label[lang]}</span>
          <small>{edition}</small>
          {showValidity && (
            <time dateTime={valid}>{en ? `Valid until ${date.format(new Date(valid))}` : `Geçerlilik: ${date.format(new Date(valid))}`}</time>
          )}
        </li>
      ))}
    </ul>
  );
}
