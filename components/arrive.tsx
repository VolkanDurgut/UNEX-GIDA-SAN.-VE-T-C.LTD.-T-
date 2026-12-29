'use client';

import { useRef, type ReactNode } from 'react';
import { useArrive } from '@/lib/use-arrive';

/** Sunucu bileşenleri için giriş kabı: `data-arrive` durumunu taşır, hareketi `className` tanımlar. */
export function Arrive({ className, line, children }: { className: string; line?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useArrive(ref, line);
  return <div ref={ref} className={className}>{children}</div>;
}
