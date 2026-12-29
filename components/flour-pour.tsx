'use client';

import type { RefObject } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import s from './flour-pour.module.css';

/** Dökülen un: kaydırdıkça yukarıdan aşağı akar. Çerçeve iner, görsel aynı ölçüde ters kayar; yani
 *  un yerinde durur, yalnızca görünen kısmı uzar. Taneler akıştan biraz hızlı düşer. */
export function FlourPour({ part, width, height, className, progress }: { part: 1 | 2; width: number; height: number; className: string; progress: MotionValue<number> }) {
  const down = useTransform(progress, [0, 1], ['-100%', '0%']);
  const up = useTransform(progress, [0, 1], ['100%', '0%']);
  const grains = useTransform(progress, [0, 1], ['-16%', '0%']);
  return (
    <div className={`${s.frame} ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <motion.div className={s.wipe} style={{ y: down }}>
        <motion.div className={s.hold} style={{ y: up }}>
          <Image src={`/media/anasayfa/un-akisi-${part}.webp`} width={width} height={height} alt="" unoptimized />
          <motion.div className={s.grains} style={{ y: grains }}>
            <Image src={`/media/anasayfa/un-taneleri-${part}.webp`} width={width} height={height} alt="" unoptimized />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Akışın ilerlemesi: unun ucu ekranın alt yarısında, okunan satırla birlikte iner. */
export function usePour(target: RefObject<HTMLElement | null>) {
  return useScroll({ target, offset: ['start 78%', 'end 70%'] }).scrollYProgress;
}
