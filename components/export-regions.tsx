'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Lang } from '@/lib/translations';
import { ExportGlobe } from './export-globe';
import styles from './export-story.module.css';

/** Kullanıcı onaylı ihracat bölgeleri; sıra dönüş yolunu kısa tutar. */
const regions = [
  { tr: 'Orta Doğu', en: 'Middle East', lon: 45, lat: 28, reach: 20 },
  { tr: 'Avrupa', en: 'Europe', lon: 14, lat: 49, reach: 24 },
  { tr: 'Afrika', en: 'Africa', lon: 19, lat: 6, reach: 36 },
  { tr: 'Amerika', en: 'Americas', lon: -84, lat: 22, reach: 48 },
  { tr: 'Asya', en: 'Asia', lon: 96, lat: 33, reach: 40 },
];
const HOLD = 4.6;

/** Bölgeler ve dünya: bölüm görünürken sırayla döner; bir bölge seçilince o bölgede kalır. */
export function ExportRegions({ lang }: { lang: Lang }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const chosen = useRef(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting && !chosen.current), { threshold: 1 });
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((active + 1) % regions.length), HOLD * 1000);
    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <>
      <ul ref={list} className={styles.regions} style={{ '--hold': `${HOLD}s` } as CSSProperties} data-playing={playing || undefined}>
        {regions.map((region, i) => (
          <li key={region.en}>
            <button type="button" aria-pressed={i === active} onClick={() => { chosen.current = true; setPlaying(false); setActive(i); }}>{region[lang]}</button>
          </li>
        ))}
      </ul>
      <ExportGlobe focus={regions[active]} label={lang === 'en' ? 'Globe highlighting Türkiye' : 'Türkiye’nin vurgulandığı dünya küresi'} />
    </>
  );
}
