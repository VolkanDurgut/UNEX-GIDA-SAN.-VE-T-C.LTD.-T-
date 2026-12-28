'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import s from './quality-cover.module.css';

/** Kapak: laboratuvar fotoğrafı tam ekran açılır, kamera yavaşça geri çekilir. Görsel hazır olunca başlar
 *  (yavaş bağlantıda en çok 2,5 saniye beklenir). Buğday tanesi açılışı kullanıcı isteğiyle kaldırıldı (28.12.2026). */
export function QualityCover({ children }: { children: ReactNode }) {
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
    <section ref={cover} id="kalite" className={`page-hero ph-hero ph-hero-g2 inner-hero ${s.cover}`}>
      <div className={s.lab} aria-hidden="true"><Image src="/media/uretim/laboratuvar-4k.webp" alt="" fill unoptimized preload /></div>
      <div className={s.shade} aria-hidden="true" />
      <div className={s.copy}>{children}</div>
    </section>
  );
}
