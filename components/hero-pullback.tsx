'use client';

import { useEffect, useRef } from 'react';

type HeroPullbackProps = {
  /** Kameranın başladığı nokta: fotoğrafın eninin ve boyunun oranı (0–1). */
  focus: [number, number];
};

/**
 * Kendinden hemen önceki kapağın fotoğrafını hazır olunca harekete geçirir.
 * Hareketin kendisi CSS'tedir; burada yalnızca başlangıç noktası ve zamanı belirlenir.
 */
export function HeroPullback({ focus: [x, y] }: HeroPullbackProps) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = marker.current?.previousElementSibling as HTMLElement | null;
    const photo = hero?.querySelector('img');
    if (!hero || !photo) return;
    let active = true;
    const start = () => {
      if (!active || hero.dataset.ready) return;
      const { clientWidth: width, clientHeight: height } = hero;
      const ratio = photo.naturalWidth / photo.naturalHeight || 1.24;
      // object-fit: cover kırpmasında odak noktasının ekrandaki yeri.
      const photoWidth = Math.max(width, height * ratio);
      const photoHeight = photoWidth / ratio;
      const [left, top] = getComputedStyle(photo).objectPosition.split(' ').map((value) => parseFloat(value) / 100);
      hero.style.setProperty('--focus-x', `${photoWidth * x - (photoWidth - width) * left}px`);
      hero.style.setProperty('--focus-y', `${photoHeight * y - (photoHeight - height) * top}px`);
      hero.dataset.ready = 'true';
    };
    photo.decode().then(start, start);
    // Yavaş bağlantıda yazı bekletilmez.
    const timer = setTimeout(start, 2500);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [x, y]);

  return <span ref={marker} hidden />;
}
