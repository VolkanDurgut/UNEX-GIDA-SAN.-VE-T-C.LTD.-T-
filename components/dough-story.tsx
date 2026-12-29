'use client';

import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import { Prose, TextReveal, Words } from './text-reveal';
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
        <TextReveal className={styles.copy}>
          {/* Kullanıcının metni (27.12.2026); aynen kullanılır. */}
          <h2 id={id}><Words>{en ? 'Consistent Performance' : 'Her Partide'}</Words> <em><Words gold from={2}>{en ? 'in Every Batch' : 'Aynı Performans'}</Words></em></h2>
          <p><Prose>{en
            ? 'We develop flour around the needs of your production line. From water absorption and dough elasticity to fermentation tolerance and baking performance, we take into account the properties that matter for your product.'
            : 'Üretim hattınızın ihtiyaçlarına göre un geliştiriyoruz. Su kaldırma kapasitesinden hamur elastikiyetine, fermantasyon toleransından pişirme performansına kadar ürününüz için önemli olan özellikleri dikkate alıyoruz.'}</Prose></p>
        </TextReveal>
      </div>
    </section>
  );
}
