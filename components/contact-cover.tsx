'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import s from './contact-cover.module.css';

/** İletişim kapağı: gerçek tesis cephesi tam ekran, yazı gökyüzünün üstünde. Görsel hazır olunca kamera
 *  yavaşça geri çekilir (yavaş bağlantıda en çok 2,5 saniye beklenir). */
export function ContactCover({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = cover.current;
    if (!node) return;
    const open = () => { node.dataset.open = 'true'; };
    node.querySelector('img')?.decode().then(open, open);
    const timer = setTimeout(open, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={cover} className={`page-hero ph-hero ph-hero-g2 inner-hero ${s.cover}`}>
      <div className={s.view} aria-hidden="true"><Image src="/media/iletisim/cephe.webp" alt="" fill quality={88} sizes="100vw" preload /></div>
      <div className={s.shade} aria-hidden="true" />
      <div className={s.copy}>{children}</div>
    </section>
  );
}
