'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import s from './quality-cover.module.css';

/** Kapak: kamera buğday tanesine yaklaşır, tane kendi çizgisinden perde gibi aralanır, arkasından laboratuvar görünür.
 *  Görseller hazır olunca başlar; yavaş bağlantıda en çok 2,5 saniye beklenir. */
export function QualityCover({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = cover.current;
    if (!node) return;
    const open = () => { node.dataset.open = 'true'; };
    Promise.all([...node.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined))).then(open);
    const timer = setTimeout(open, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={cover} id="kalite" className={`page-hero ph-hero ph-hero-g2 inner-hero ${s.cover}`}>
      <div className={s.lab} aria-hidden="true"><Image src="/media/laboratuvar-4k.webp" alt="" fill unoptimized preload /></div>
      <div className={s.shade} aria-hidden="true" />
      <div className={s.copy}>{children}</div>
      <div className={s.grain} aria-hidden="true">
        <div className={s.night} />
        {(['sol', 'sag'] as const).map((side) => (
          <div key={side} className={`${s.half} ${side === 'sol' ? s.left : s.right}`}>
            <Image className={s.sharp} src={`/media/bugday-${side}.webp`} alt="" fill unoptimized preload />
            <Image className={s.near} src={`/media/bugday-${side}-yakin.webp`} alt="" fill unoptimized preload />
          </div>
        ))}
      </div>
    </section>
  );
}
