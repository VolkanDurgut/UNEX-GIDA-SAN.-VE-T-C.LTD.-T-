'use client';

import { useId, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import { FlourPour, usePour } from './flour-pour';
import { Prose, TextReveal, Words } from './text-reveal';
import styles from './dough-story.module.css';

export function DoughStory({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  const en = lang === 'en';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, .45], [38, -12]);
  const target = useRef<HTMLDivElement>(null);
  const pour = usePour(target);
  // Un hamurun yerine ulaşınca hamur kabarır.
  const settle = useTransform(pour, [.5, 1], [34, 0]);
  const grow = useTransform(pour, [.5, 1], [.84, 1]);
  const reveal = useTransform(pour, [.5, .85], [0, 1]);

  return (
    <section ref={ref} aria-labelledby={id} className={styles.story}>
      <div className={styles.inner}>
        <div className={styles.art} aria-hidden="true">
          <div ref={target} className={styles.pour}><FlourPour part={1} width={1900} height={1300} className={styles.fill} progress={pour} /></div>
          <motion.div className={styles.dough} style={{ y: settle, scale: grow, opacity: reveal }} />
          <motion.div className={styles.flour} style={{ x: drift, opacity: reveal }} />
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
