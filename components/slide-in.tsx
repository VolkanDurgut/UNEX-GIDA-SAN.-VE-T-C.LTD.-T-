'use client';

import { useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import s from './slide-in.module.css';

type SlideInProps = {
  as?: 'div' | 'span' | 'li' | 'p' | 'figure';
  from: 'left' | 'right' | 'up';
  className?: string;
  children: ReactNode;
};

/** Ekrana girince soldan, sağdan veya alttan gelip yerine oturur. Mesafe: --slide (CSS). */
export function SlideIn({ as: Tag = 'div', from, className = '', children }: SlideInProps) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: .15, margin: '0px 30% -8% 30%' });
  return (
    <Tag ref={ref as never} className={`${s.slide} ${s[from]} ${className}`} data-seen={seen || undefined}>
      {children}
    </Tag>
  );
}
