'use client';

import { useEffect, useRef } from 'react';
import s from './policy-list.module.css';

const GAP = 420;

/** Politika maddeleri: altın çizgi maddeden maddeye iner; ulaştığı madde koyulaşır, onay işareti çizilir.
 *  Aynı anda görünen maddeler sırayla işlenir. Betik yoksa ya da azaltılmış harekette liste tamamlanmış görünür. */
export function PolicyList({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (list.getBoundingClientRect().top < innerHeight) return;
    const rows = [...list.children] as HTMLElement[];
    const timers: ReturnType<typeof setTimeout>[] = [];
    let next = 0;
    rows.forEach((row) => { row.dataset.check = 'wait'; });
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        observer.unobserve(target);
        const at = Math.max(performance.now(), next);
        next = at + GAP;
        timers.push(setTimeout(() => { (target as HTMLElement).dataset.check = 'done'; }, at - performance.now()));
      }
    }, { rootMargin: '0px 0px -24% 0px' });
    rows.forEach((row) => observer.observe(row));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      rows.forEach((row) => { delete row.dataset.check; });
    };
  }, []);

  return (
    <ul ref={ref} className={s.list}>
      {items.map((item) => (
        <li key={item}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
