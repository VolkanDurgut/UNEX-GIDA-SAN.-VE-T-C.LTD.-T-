import Link from 'next/link';
import type { Lang } from '@/lib/translations';
import { privacyHref } from '@/lib/privacy';
import s from './privacy.module.css';

/** Formlardaki aydınlatma satırı. Bilgilendirmedir, onay istemez
 *  (KVKK 2026/347 sayılı İlke Kararı: aydınlatma için onay kutusu konmaz). */
export function PrivacyNote({ lang, cv }: { lang: Lang; cv?: boolean }) {
  const en = lang === 'en';
  const link = <Link href={privacyHref(lang)} target="_blank">{en ? 'Privacy Notice' : 'Aydınlatma Metni'}</Link>;
  return (
    <p className={s.note}>
      {en ? <>The {link} explains how we use your personal data.</> : <>Kişisel verilerinizi nasıl kullandığımızı {link} anlatır.</>}
      {cv && (en ? ' Please leave out details such as health, religion or union membership from your CV.' : ' CV’nize sağlık, din veya sendika üyeliği gibi bilgileri eklemeyin.')}
    </p>
  );
}
