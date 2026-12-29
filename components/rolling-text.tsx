'use client';

import { useEffect, useRef } from 'react';
import { useArrive } from '@/lib/use-arrive';
import s from './rolling-text.module.css';

/** Rakamları `from` değerinden `to` değerine döndüren geçici katman; bitince kendini siler. */
function roll(root: HTMLElement, to: string, from: string | null, delay = 0) {
  root.querySelector(`.${s.reel}`)?.remove();
  const reel = document.createElement('span');
  reel.className = s.reel;
  reel.setAttribute('aria-hidden', 'true');
  let last: Animation | undefined;
  let k = 0;
  [...to].forEach((char, i) => {
    const cell = document.createElement('span');
    cell.textContent = char === ' ' ? '\u00a0' : char;
    reel.append(cell);
    if (!/\d/.test(char)) return;
    const start = from && /\d/.test(from[i] ?? '') ? Number(from[i]) : 0;
    const steps = (Number(char) - start + 10) % 10 + (from === null ? 10 * (1 + (k % 2)) : 0);
    if (!steps) return;
    cell.className = s.cell;
    const column = document.createElement('span');
    column.textContent = Array.from({ length: steps + 1 }, (_, n) => (start + n) % 10).join('\n');
    cell.append(column);
    last = column.animate(
      [{ transform: 'none' }, { transform: `translateY(${(-100 * steps) / (steps + 1)}%)` }],
      { duration: (from === null ? 1700 : 750) + k * 90, delay, easing: 'cubic-bezier(.2,.75,.15,1)', fill: 'both' },
    );
    k += 1;
  });
  if (!last) return;
  root.append(reel);
  last.finished.then(() => reel.remove(), () => reel.remove());
}

/** Sayı: ekrana gelince hane hane döner; değeri değişirse eskisinden yenisine akar (`arrive={false}`: yalnızca değişince).
 *  Metin sayfada olduğu gibi durur; dönen katman geçicidir, seçilemez ve ekran okuyucuya okunmaz. */
export function RollingText({ value, delay = 0, arrive = true, eager = false }: { value: string; delay?: number; arrive?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  useArrive(ref, arrive ? 14 : 0, arrive ? (node) => roll(node, value, null, delay) : undefined, eager);

  useEffect(() => {
    const old = previous.current;
    previous.current = value;
    if (old === value || !ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    roll(ref.current, value, old);
  }, [value]);

  return <span ref={ref} className={s.root}><span>{value}</span></span>;
}
