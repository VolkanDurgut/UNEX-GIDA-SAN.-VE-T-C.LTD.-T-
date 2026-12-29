'use client';

import { useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import { exportRoutes } from '@/lib/export-routes';
import { useArrive } from '@/lib/use-arrive';
import s from './live-routes.module.css';

const size = { width: 2200, height: 1474, unoptimized: true } as const;

/** Canlı rotalar: harita rotasız başlar, çizgiler Türkiye'den yakından uzağa sırayla uzar. Hepsi varınca
 *  özgün görsel belirir ve rotalardan birkaç kez ışık geçer. Betik yoksa özgün görsel doğrudan görünür. */
export function LiveRoutes({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useArrive(ref, 38);
  return (
    <div ref={ref} className={s.map}>
      <Image className={s.blank} src="/media/ihracat/ihracat-haritasi.webp" {...size} loading="eager" alt="" />
      <Image className={s.full} src="/media/ihracat/ihracat-hatlari.webp" {...size} alt={alt} />
      <svg viewBox="0 0 2200 1474" aria-hidden="true">
        {exportRoutes.map((d, i) => (
          <g key={d} style={{ '--i': i } as CSSProperties}>
            <path className={s.line} d={d} pathLength={1} />
            <path className={s.light} d={d} pathLength={1} />
          </g>
        ))}
      </svg>
    </div>
  );
}
