'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { DURATION, EASE } from '@/lib/motion';
import { TextReveal } from './text-reveal';
import s from './chairman-stage.module.css';

/**
 * Başkanın portresi: ekran boyunca uzanan ince çizgi masasıdır, arkasında Unex logosunun silueti
 * dışa doğru genişler. Ana sayfada kısa metinle, mesaj sayfasında (`letter`) mesajın tamamıyla
 * kullanılır; orada portre ilk ekrana sığar ve mektup okunurken yerinde kalır.
 */
export function ChairmanStage({ name, role, label, letter = false, children }: { name: string; role: string; label: string; letter?: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  const enter = (from: Record<string, number | string>, to: Record<string, number | string>, delay: number, duration: number = DURATION.slow) => ({
    variants: { wait: from, in: { ...to, transition: reduce ? { duration: 0 } : { duration, delay, ease: EASE } } },
  });

  return (
    <motion.section
      className={`${s.stage} ${letter ? s.letter : ''}`}
      aria-label={label}
      initial="wait"
      whileInView="in"
      viewport={{ once: true, amount: letter ? 0.05 : 0.25 }}
    >
      <div className={s.scene}>
        <div className={s.figure}>
          <div className={s.person}>
            <motion.div className={s.rings} aria-hidden {...enter({ clipPath: 'circle(0% at 50% 82%)' }, { clipPath: 'circle(100% at 50% 82%)' }, 0.35, 2.4)}>
              <Image src="/media/marka/unex-halkalar.svg" width={2800} height={1420} alt="" unoptimized />
            </motion.div>
            <div className={s.window}>
              <motion.div {...enter({ y: '30%', opacity: 0 }, { y: '0%', opacity: 1 }, 0.15)}>
                <Image src="/media/hakkimizda/baskan.webp" width={2344} height={3544} unoptimized preload={letter} alt={name} />
              </motion.div>
            </div>
          </div>
          <motion.span className={s.desk} aria-hidden {...enter({ scaleX: 0 }, { scaleX: 1 }, 0)} />
          <p className={s.name}><strong>{name}</strong>{role}</p>
        </div>
        {letter
          ? <motion.div className={s.copy} {...enter({ y: 28, opacity: 0 }, { y: 0, opacity: 1 }, 0.3)}>{children}</motion.div>
          : <TextReveal className={s.copy}>{children}</TextReveal>}
      </div>
    </motion.section>
  );
}
