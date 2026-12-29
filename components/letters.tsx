'use client';

import { Fragment, useRef, useState, type CSSProperties } from 'react';
import { useArrive } from '@/lib/use-arrive';
import s from './letters.module.css';

function Word({ text, from }: { text: string; from: number }) {
  return <span className={s.word}>{[...text].map((letter, i) => <span key={i} data-letter style={{ '--i': from + i } as CSSProperties}>{letter}</span>)}</span>;
}

/** Harflerine ayrılmış yazı; satırlar yine kelime arasından bölünür. */
function Letters({ text, from = 0 }: { text: string; from?: number }) {
  let at = from;
  return text.split(' ').map((word, i) => {
    const start = at;
    at += word.length + 1;
    return <Fragment key={i}>{i > 0 && ' '}<Word text={word} from={start} /></Fragment>;
  });
}

/** Değişen ad: eskisinin harfleri yukarı çekilir, yenisi alttan harf harf gelir. İlk ad hareketsizdir. */
export function FlipName({ value }: { value: string }) {
  const [names, setNames] = useState({ now: value, old: '' });
  if (names.now !== value) setNames({ now: value, old: names.now });
  return (
    <h3 className={s.flip} aria-label={value}>
      <span key={value} className={names.old ? s.enter : undefined} aria-hidden="true"><Letters text={value} /></span>
      {names.old && <span key={`${names.old}>${value}`} className={s.leave} aria-hidden="true"><Letters text={names.old} /></span>}
    </h3>
  );
}

/** Harfler karışık durur, sonra yer değiştirerek yerlerine dizilir. */
function sort(node: HTMLElement) {
  const letters = [...node.querySelectorAll<HTMLElement>('[data-letter]')];
  const spots = letters.map((letter) => ({ x: letter.offsetLeft, y: letter.offsetTop }));
  letters.forEach((letter, i) => {
    const spot = spots[(i * 7 + 5) % letters.length];
    const x = spot.x - spots[i].x;
    const y = spot.y - spots[i].y;
    const lift = (i % 2 ? 1 : -1) * (0.35 + 0.25 * (i % 3));
    const mixed = `translate(${x}px, ${y}px)`;
    letter.animate(
      [
        { transform: mixed, opacity: 0 },
        { transform: mixed, opacity: 0.55, offset: 0.14 },
        { transform: mixed, opacity: 0.55, offset: 0.26, easing: 'cubic-bezier(.5,0,.3,1)' },
        { transform: `translate(${x * 0.45}px, calc(${y * 0.45}px + ${lift}em)) rotate(${lift * 14}deg)`, opacity: 0.9, offset: 0.62, easing: 'cubic-bezier(.3,0,.1,1)' },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 2300, delay: i * 16, fill: 'backwards' },
    );
  });
}

/** Formül başlığı: harfleri bir karışımın parçaları gibi yer değiştirip dizilir. */
export function SortedTitle({ title, accent, className }: { title: string; accent: string; className: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useArrive(ref, 24, sort);
  return (
    <h2 ref={ref} className={`${className} ${s.sorted}`} aria-label={`${title} ${accent}`}>
      <span aria-hidden="true"><Letters text={title} /> <em><Letters text={accent} /></em></span>
    </h2>
  );
}
