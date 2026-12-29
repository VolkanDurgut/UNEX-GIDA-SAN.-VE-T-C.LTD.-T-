import type { ReactNode } from 'react';
import Image from 'next/image';
import s from './contact-cover.module.css';

/** İletişim kapağı: ekranın üçte ikisi; solda yazı, sağda yumuşak ışıkta başaklar. Altta beyaza karışır,
 *  sayfanın devamı ilk bakışta görünür. */
export function ContactCover({ children }: { children: ReactNode }) {
  return (
    <section className={`page-hero ph-hero ph-hero-g2 inner-hero ${s.cover}`}>
      <div className={s.light} aria-hidden="true"><Image src="/media/iletisim/basak-zemin.webp" alt="" fill quality={88} sizes="(max-width: 900px) 200vw, 100vw" preload /></div>
      <div className={s.wheat} aria-hidden="true"><Image src="/media/anasayfa/bugday-basaklari.webp" alt="" width={2880} height={1138} quality={88} sizes="(max-width: 900px) 100vw, 1200px" preload /></div>
      <div className={s.copy}>{children}</div>
    </section>
  );
}
