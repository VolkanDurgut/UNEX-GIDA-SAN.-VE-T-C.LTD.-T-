'use client';

import { motion, useReducedMotion, Variants } from 'framer-motion';
import { ReactNode, useState } from 'react';
import { DURATION, EASE, RISE, STAGGER } from '@/lib/motion';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  className?: string;
};

const offsets: Record<NonNullable<RevealProps['direction']>, { x?: number; y?: number }> = {
  up: { y: RISE },
  left: { x: -28 },
  right: { x: 28 },
  none: {},
};

export function Reveal({ children, delay = 0, direction = 'up', className }: RevealProps) {
  const reduce = useReducedMotion();
  // `reveal-pending`: blok görünür olana kadar var. CSS (globals.css, "Hareket
  // dili") bu sınıfla etiket çizgisini ve başlığı bloktan BİRAZ SONRA
  // belirtir (etiket → başlık → metin sırası). Sınıf SSR ile istemcide aynı
  // (state false başlar) → hidrasyon uyuşmazlığı yok; azaltılmış hareket
  // tercihinde CSS tarafı media query ile zaten devre dışı.
  const [seen, setSeen] = useState(false);
  const variants: Variants = {
    hidden: { opacity: 0, ...offsets[direction] },
    visible: { opacity: 1, x: 0, y: 0, transition: reduce ? { duration: 0 } : { duration: DURATION.slow, delay, ease: EASE } },
  };

  return (
    <motion.div
      className={`${className ? `${className} ` : ''}reveal${seen ? '' : ' reveal-pending'}`}
      initial="hidden"
      whileInView="visible"
      onViewportEnter={() => setSeen(true)}
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const container: Variants = { hidden: {}, visible: { transition: { staggerChildren: reduce ? 0 : STAGGER } } };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  direction = 'up',
}: {
  children: ReactNode;
  className?: string;
  direction?: RevealProps['direction'];
}) {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: { opacity: 0, ...offsets[direction ?? 'up'] },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: reduce ? 0 : DURATION.base, ease: EASE } },
  };
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}