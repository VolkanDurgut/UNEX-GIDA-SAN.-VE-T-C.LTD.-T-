'use client';

import { useEffect, useRef } from 'react';
import { Eye, Handshake, Target } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import s from './about-purpose.module.css';

/**
 * Misyon, vizyon ve değerler; ana sayfada ve Hakkımızda sayfasında ortaktır.
 * Kartlar sırayla belirir, ikonlar çizilir. Betik yoksa ya da azaltılmış hareket seçiliyse kartlar baştan görünürdür.
 */
export function AboutPurpose({ lang }: { lang: Lang }) {
  const grid = useRef<HTMLDivElement>(null);
  const t = translations[lang].about;
  const purpose = [
    { icon: Target, title: t.missionTitle, text: t.mission },
    { icon: Eye, title: t.visionTitle, text: t.vision },
    { icon: Handshake, title: t.valuesTitle, text: t.values },
  ];

  useEffect(() => {
    if (!grid.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = [...grid.current.children] as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.state = 'in';
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });
    for (const card of cards) {
      // Ekranda zaten görünen kart yeniden gizlenmez.
      if (card.getBoundingClientRect().top < innerHeight) continue;
      card.querySelectorAll('svg > *').forEach((line) => line.setAttribute('pathLength', '1'));
      card.dataset.state = 'wait';
      observer.observe(card);
    }
    return () => {
      observer.disconnect();
      for (const card of cards) delete card.dataset.state;
    };
  }, []);

  return (
    <section className={s.purpose} aria-label={purpose.map(({ title }) => title).join(', ')}>
      <div ref={grid} className={`container ${s.grid}`}>
        {purpose.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon strokeWidth={1.4} aria-hidden />
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
