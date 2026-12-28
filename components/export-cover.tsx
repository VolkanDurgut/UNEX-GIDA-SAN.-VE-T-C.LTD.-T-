'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import styles from './export-cover.module.css';

/** Kapak: konteyner kapıları açılır, arkasından liman görünür. Yazı hareketsizdir.
 *  Kapılar, üç görsel de hazır olunca açılır; yavaş bağlantıda en çok 2,5 saniye beklenir. */
export function ExportCover({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = cover.current;
    if (!node) return;
    const open = () => { node.dataset.open = 'true'; };
    const images = [...node.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined));
    Promise.all(images).then(open);
    const timer = setTimeout(open, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={cover} className={`page-hero ph-hero ph-hero-g2 inner-hero ${styles.cover}`}>
      <div className={styles.view} aria-hidden="true">
        <Image src="/media/ihracat/liman.webp" alt="" width={2800} height={2800} unoptimized preload />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.copy}>{children}</div>
      <div className={styles.doors} aria-hidden="true">
        <div className={`${styles.door} ${styles.left}`}><Image src="/media/ihracat/konteyner-sol.webp" alt="" fill unoptimized preload /></div>
        <div className={`${styles.door} ${styles.right}`}><Image src="/media/ihracat/konteyner-sag.webp" alt="" fill unoptimized preload /></div>
      </div>
    </section>
  );
}
