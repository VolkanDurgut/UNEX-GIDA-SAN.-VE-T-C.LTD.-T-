'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { purposeArt } from '@/lib/purpose-art';
import { translations, type Lang } from '@/lib/translations';
import s from './about-purpose.module.css';

/**
 * Misyon, vizyon ve değerler; ana sayfada ve Hakkımızda sayfasında ortaktır. Solda buğday tarlası,
 * yanında dört eşit kare: tek cümlelik özet, misyon, vizyon ve değerler. Kareler ekrana girince çizgi
 * resimleri çizilir; fareyle üzerine gelince kare laciverte döner. Betik yoksa ya da azaltılmış hareket seçiliyse her şey baştan görünür.
 */
export function AboutPurpose({ lang }: { lang: Lang }) {
  const grid = useRef<HTMLDivElement>(null);
  const t = translations[lang].about;
  const purpose = [
    { key: 'mission', title: t.missionTitle, text: t.mission },
    { key: 'vision', title: t.visionTitle, text: t.vision },
    { key: 'values', title: t.valuesTitle, text: t.values },
  ] as const;
  const [lead, years, middle, partners, end] = t.purposeLine;

  useEffect(() => {
    if (!grid.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tiles = [...grid.current.children] as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.state = 'in';
        observer.unobserve(target);
      }
    }, { threshold: 0.2 });
    for (const tile of tiles) {
      // Ekranda zaten görünen karo yeniden gizlenmez.
      if (tile.getBoundingClientRect().top < innerHeight) continue;
      tile.dataset.state = 'wait';
      observer.observe(tile);
    }
    return () => {
      observer.disconnect();
      for (const tile of tiles) delete tile.dataset.state;
    };
  }, []);

  return (
    <section className={s.purpose} aria-label={purpose.map(({ title }) => title).join(', ')}>
      <div ref={grid} className={s.grid}>
        <div className={`${s.tile} ${s.field}`}>
          <Image src="/media/marka/bugday-tarlasi.webp" alt="" fill quality={88} sizes="(max-width: 960px) 100vw, 45vw" />
        </div>
        <div className={`${s.tile} ${s.line}`}>
          <p>{lead} <strong>{years}</strong> {middle} <strong>{partners}</strong> {end}</p>
        </div>
        {purpose.map(({ key, title, text }) => {
          const art = purposeArt[key];
          return (
            <div key={key} className={`${s.tile} ${s[key]}`}>
              <svg viewBox={art.box} aria-hidden>
                {art.lines.map((d) => <path key={d} d={d} pathLength={1} />)}
                {'faint' in art && <path className={s.faint} d={art.faint} />}
              </svg>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
