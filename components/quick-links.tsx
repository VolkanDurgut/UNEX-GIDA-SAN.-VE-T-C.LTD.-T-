'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { useArrive } from '@/lib/use-arrive';
import s from './quick-links.module.css';

/** Hızlı bağlantılar: iki kart soldan, iki kart sağdan gelir, ortada tek şeritte birleşir.
 *  Birleşme anında ortadan iki uca altın bir çizgi açılır, simgeler sırayla yerine oturur. */
export function QuickLinks({ label, items }: { label: string; items: { key: string; href: string; title: string; text: string; icon: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  useArrive(ref, 6);
  return (
    <section ref={ref} className={`ph-strip ${s.strip}`} aria-label={label}>
      <div className={`container ph-strip-grid ${s.grid}`}>
        {items.map((item) => (
          <Link key={item.key} href={item.href} className="ph-strip-item">
            <Image src={item.icon} alt="" width={44} height={44} unoptimized />
            <span>
              <strong>{item.title}</strong>
              <small>{item.text}</small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
