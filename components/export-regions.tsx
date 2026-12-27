'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/translations';
import { ExportGlobe, type Focus } from './export-globe';
import styles from './export-story.module.css';

/**
 * Kullanıcı onaylı ihracat bölgeleri; sıra dönüş yolunu kısa tutar.
 * `view`: kürenin durduğu bakış [boylam, enlem]. Türkiye ile bölge birlikte görünür; Amerika’da rota ufkun ardından gelir.
 */
const regions = [
  { tr: 'Orta Doğu', en: 'Middle East', lon: 45, lat: 28, reach: 20, view: [37, -1], tag: 'above' },
  { tr: 'Avrupa', en: 'Europe', lon: 14, lat: 49, reach: 24, view: [21, 8], tag: 'right' },
  { tr: 'Afrika', en: 'Africa', lon: 19, lat: 6, reach: 36, view: [23, -19], tag: 'right' },
  { tr: 'Amerika', en: 'Americas', lon: -84, lat: 27, reach: 48, view: [-60, -7], tag: 'above' },
  { tr: 'Asya', en: 'Asia', lon: 96, lat: 33, reach: 40, view: [64, -1], tag: 'below' },
] satisfies (Focus & { tr: string; en: string })[];
const HOLD = 5;

/** Bölgeler ve dünya: bölüm görününce beş bölgeyi bir kez gezer ve durur; bir bölge seçilince o bölgede kalır. */
export function ExportRegions({ lang }: { lang: Lang }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const chosen = useRef(false);
  const visited = useRef(1);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting && !chosen.current), { threshold: 1 });
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (visited.current === regions.length) { chosen.current = true; setPlaying(false); return; }
      visited.current += 1;
      setActive((active + 1) % regions.length);
    }, HOLD * 1000);
    return () => clearTimeout(timer);
  }, [playing, active]);
  // Altın zemin seçili düğmenin yerine kayar.
  useEffect(() => {
    const bar = list.current!, place = () => {
      const button = bar.querySelector<HTMLElement>('[aria-pressed="true"]')!;
      bar.style.setProperty('--x', `${button.offsetLeft}px`);
      bar.style.setProperty('--w', `${button.offsetWidth}px`);
      bar.dataset.ready = '';
    };
    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(bar);
    return () => sizes.disconnect();
  }, [active]);

  return (
    <>
      <ul ref={list} className={styles.regions}>
        {regions.map((region, i) => (
          <li key={region.en}>
            <button type="button" aria-pressed={i === active} onClick={() => { chosen.current = true; setPlaying(false); setActive(i); }}>{region[lang]}</button>
          </li>
        ))}
      </ul>
      <ExportGlobe focus={regions[active]} label={lang === 'en' ? 'Globe showing a route from Türkiye to the selected region' : 'Türkiye’den seçili bölgeye uzanan rotayı gösteren dünya küresi'} />
    </>
  );
}
