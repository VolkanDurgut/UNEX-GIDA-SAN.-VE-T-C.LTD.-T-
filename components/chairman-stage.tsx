'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { DURATION, EASE } from '@/lib/motion';
import s from './chairman-stage.module.css';

/** UNEX harfleri, yatayda genişletilmiş çizim. `w`: harf eni, `v`: dikey, `h`: yatay kalınlık. */
function word(w: number, v: number, h: number, gap: number) {
  const H = 200;
  const r = 104;
  const x = [0, 1, 2, 3].map((i) => i * (w + gap));
  const k = v * 1.25;
  const waist = v * 0.62;
  return {
    box: `0 0 ${4 * w + 3 * gap} ${H}`,
    path: [
      `M${x[0]} 0h${v}v${H - r}q0 ${r - h} ${r - h} ${r - h}h${w - 2 * v - 2 * (r - h)}q${r - h} 0 ${r - h} ${h - r}v${r - H}h${v}v${H - r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}z`,
      `M${x[1]} ${H}v${-H}h${k}L${x[1] + w - v} ${H - h * 1.35}V0h${v}v${H}h${-k}L${x[1] + v} ${h * 1.35}V${H}z`,
      `M${x[2]} 0h${w}v${h}h${v - w}v${(H - 3 * h) / 2}h${w - v - 14}v${h}h${v + 14 - w}v${(H - 3 * h) / 2}h${w - v}v${h}h${-w}z`,
      `M${x[3]} 0h${k}L${x[3] + w / 2} ${H / 2 - waist * 0.52}L${x[3] + w - k} 0h${k}L${x[3] + w / 2 + waist} ${H / 2}L${x[3] + w} ${H}h${-k}L${x[3] + w / 2} ${H / 2 + waist * 0.52}L${x[3] + k} ${H}h${-k}L${x[3] + w / 2 - waist} ${H / 2}z`,
    ].join(''),
  };
}
const words = [{ className: s.wide, ...word(440, 74, 50, 26) }, { className: s.narrow, ...word(212, 58, 46, 18) }];

/**
 * Başkanın portresi. İnce çizgi masasıdır, altında UNEX yazar; arkasında Unex logosunun silueti
 * dışa doğru genişler. Ana sayfada ve mesaj sayfasının kapağında kullanılır.
 */
export function ChairmanStage({ name, cover = false, labelledBy, children }: { name: string; cover?: boolean; labelledBy: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const enter = (from: Record<string, number | string>, to: Record<string, number | string>, delay: number, duration: number = DURATION.slow) => ({
    variants: { wait: from, in: { ...to, transition: { duration, delay, ease: EASE } } },
  });

  return (
    <motion.section
      className={`${s.stage} ${cover ? s.cover : ''}`}
      aria-labelledby={labelledBy}
      initial={reduce ? false : 'wait'}
      whileInView="in"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className={s.scene}>
        <div className={s.person}>
          <motion.div className={s.rings} aria-hidden {...enter({ clipPath: 'circle(0% at 50% 82%)' }, { clipPath: 'circle(100% at 50% 82%)' }, 0.35, 2.4)}>
            <Image src="/media/marka/unex-halkalar.svg" width={2800} height={1420} alt="" unoptimized />
          </motion.div>
          <div className={s.window}>
            <motion.div {...enter({ y: '30%', opacity: 0 }, { y: '0%', opacity: 1 }, 0.15)}>
              <Image src="/media/hakkimizda/baskan.webp" width={632} height={693} quality={92} sizes="(max-width: 860px) 84vw, 600px" preload={cover} alt={name} />
            </motion.div>
          </div>
        </div>
        <motion.div className={s.copy} {...enter({ y: 28, opacity: 0 }, { y: 0, opacity: 1 }, 0.3)}>{children}</motion.div>
      </div>
      <motion.div className={s.desk} aria-hidden {...enter({ scaleX: 0 }, { scaleX: 1 }, 0)} />
      <motion.div className={s.word} aria-hidden {...enter({ y: '40%', opacity: 0 }, { y: '0%', opacity: 1 }, 0)}>
        {words.map(({ className, box, path }) => <svg key={box} className={className} viewBox={box}><path d={path} /></svg>)}
      </motion.div>
    </motion.section>
  );
}
