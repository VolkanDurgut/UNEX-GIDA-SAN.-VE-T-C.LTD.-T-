'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { translations, type Lang } from '@/lib/translations';
import s from './about-purpose.module.css';

/**
 * Misyon, vizyon ve değerler; ana sayfada ve Hakkımızda sayfasında ortaktır. Beyaz zeminde ortada altın
 * başak, iki yanında dört metin. Ekrana girince başak yerine süzülür, metinler ondan dışa doğru belirir.
 * Betik yoksa ya da azaltılmış hareket seçiliyse her şey baştan görünür.
 */
export function AboutPurpose({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const t = translations[lang].about;
  const [lead, years, middle, partners, end] = t.purposeLine;
  const purpose = [
    { title: t.missionTitle, text: t.mission },
    { title: t.visionTitle, text: t.vision },
    { title: t.valuesTitle, text: t.values },
  ];

  useEffect(() => {
    const section = root.current;
    if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Ekranda zaten görünen bölüm yeniden gizlenmez.
    if (section.getBoundingClientRect().top < innerHeight) return;
    section.dataset.state = 'wait';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.dataset.state = 'in';
      observer.disconnect();
    }, { rootMargin: '0px 0px -30% 0px' });
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.state;
    };
  }, []);

  return (
    <section ref={root} className={s.purpose} aria-label={purpose.map(({ title }) => title).join(', ')}>
      <div className={s.grid}>
        <div className={s.ear}>
          <Image src="/media/anasayfa/bugday-basagi.webp" width={1820} height={2590} unoptimized alt="" />
        </div>
        <p className={s.line}>{lead} <strong>{years}</strong> {middle} <strong>{partners}</strong> {end}</p>
        {purpose.map(({ title, text }) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
