'use client';

import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import styles from './dough-story.module.css';

export function DoughStory({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  const en = lang === 'en';
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, .45], [38, -12]);
  const fall = useTransform(scrollYProgress, [0, .42], [-38, 12]);
  const settle = useTransform(scrollYProgress, [.1, .52], [42, 0]);
  const reveal = useTransform(scrollYProgress, [.05, .35], [.35, 1]);

  return (
    <section ref={ref} aria-labelledby={id} className={styles.story}>
      <div className={styles.inner}>
        <div className={styles.art} aria-hidden="true">
          <motion.div className={styles.trail} style={still ? {} : { x: drift, y: fall }} />
          <motion.div className={styles.dough} style={still ? {} : { y: settle, opacity: reveal }} />
          <motion.div className={styles.flour} style={still ? {} : { x: drift }} />
        </div>
        <div className={styles.copy}>
          <h2 id={id}>{en ? 'Developing' : 'Unu'} <span>{en ? 'Flour' : 'Geliştirmek'}</span></h2>
          <p>{en
            ? 'Unex produces flours for the needs of professional producers, with high fermentation tolerance, strong dough balance and consistent rising performance.'
            : 'Unex, profesyonel üreticilerin ihtiyaçlarına göre; yüksek fermantasyon toleransı, güçlü hamur dengesi ve tutarlı kabarma performansı sunan unlar üretir.'}</p>
        </div>
      </div>
    </section>
  );
}
