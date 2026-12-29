'use client';

import { Fragment, useRef, type CSSProperties, type ReactNode } from 'react';
import { useArrive } from '@/lib/use-arrive';
import s from './text-reveal.module.css';

/** Başlığı kelimelere ayırır; `gold` satırından yerine oturduktan sonra bir kez ışık geçer. */
export function Words({ children, from = 0, gold = false }: { children: string; from?: number; gold?: boolean }) {
  return children.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className={s.word} style={{ '--i': from + i } as CSSProperties}><span className={gold ? s.gold : undefined}>{word}</span></span>
    </Fragment>
  ));
}

/** Paragraf: kelimeler okuma sırasıyla belirir. Satır düzeni değişmez, metin seçilebilir kalır. */
export function Prose({ children }: { children: string }) {
  return children.split(' ').map((word, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className={s.ink} style={{ '--i': i } as CSSProperties}>{word}</span></Fragment>
  ));
}

/** Yazı bloğu: ekrana girince başlığın kelimeleri satırın altından yükselir, ardından paragraf ve bağlantı gelir. */
export function TextReveal({ className, eager, children }: { className?: string; eager?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useArrive(ref, 20, undefined, eager);
  return <div ref={ref} className={`${s.block} ${className ?? ''}`}>{children}</div>;
}
