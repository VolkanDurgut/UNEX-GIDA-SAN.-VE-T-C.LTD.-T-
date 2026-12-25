'use client';

import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import styles from './baking-story.module.css';

export function BakingStory({ lang }: { lang: Lang }) {
  const section = useRef<HTMLElement>(null);
  const id = useId();
  const en = lang === 'en';
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, .5], [-48, 0]);
  const loaf = useTransform(scrollYProgress, [.05, .52], [-38, 0]);
  const pizza = useTransform(scrollYProgress, [.1, .56], [42, 0]);
  const pasta = useTransform(scrollYProgress, [.14, .6], [58, 0]);
  const pastry = useTransform(scrollYProgress, [.18, .64], [72, 0]);

  return (
    <section className={styles.story} ref={section} aria-labelledby={id}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id={id}>{en ? 'A Solution' : 'Her Sektöre'} <span>{en ? 'for Every Sector' : 'Özel Çözüm'}</span></h2>
          <p>{en
            ? 'Unex is a strategic solution partner that adds value to the production goals of industrial bread, bakery, biscuit, pasta and noodle producers.'
            : 'Unex; endüstriyel ekmek, unlu mamul, bisküvi, makarna ve noodle üreticilerinin üretim hedeflerine değer katan stratejik çözüm ortağıdır.'}</p>
        </div>
        <div className={styles.scene} aria-hidden="true">
          <motion.div className={styles.trail} style={still ? {} : { x: drift }} />
          <motion.div className={styles.pizza} style={still ? {} : { x: pizza }} />
          <motion.div className={styles.loaf} style={still ? {} : { x: loaf }} />
          <motion.div className={styles.pasta} style={still ? {} : { y: pasta }} />
          <motion.div className={styles.pastry} style={still ? {} : { y: pastry }} />
        </div>
      </div>
    </section>
  );
}
