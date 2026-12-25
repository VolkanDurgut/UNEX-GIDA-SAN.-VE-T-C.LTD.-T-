'use client';

import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import styles from './milling-story.module.css';

export function MillingStory({ lang }: { lang: Lang }) {
  const section = useRef<HTMLElement>(null);
  const id = useId().replace(/:/g, '');
  const en = lang === 'en';
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const rear = useTransform(scrollYProgress, [0, .65, 1], [-54, 0, 14]);
  const front = useTransform(scrollYProgress, [0, .65, 1], [86, 0, -35]);
  const grain = useTransform(scrollYProgress, [.14, .52], [-46, 8]);
  const flow = useTransform(scrollYProgress, [.23, .64], [.28, 1]);
  const dust = useTransform(scrollYProgress, [.25, .7], [-35, 24]);

  return (
    <section ref={section} className={styles.story} aria-labelledby={id}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id={id}>{en ? 'The Right Wheat,' : 'Doğru Ham\u00a0Madde,'} <span>{en ? 'a Flawless Process' : 'Kusursuz Süreç'}</span></h2>
          <p>{en ? 'Unex draws its production strength from a deep knowledge of the grain trade. It selects the right wheat and processes it with advanced milling technology to deliver the same high quality in every batch.' : 'Unex, üretim gücünü tahıl ticaretindeki derin bilgisinden alır. En doğru buğdayı seçer, ileri değirmencilik teknolojisiyle işleyerek her partide aynı yüksek kaliteyi sağlar.'}</p>
        </div>
        <div className={styles.scene} aria-hidden="true">
          <motion.div className={styles.rear} style={{ x: still ? 0 : rear }} />
          <motion.div className={styles.grain} style={{ y: still ? 0 : grain }} />
          <svg className={styles.mill} viewBox="0 0 800 800">
            <defs>
              {/* Kontur, özgün 1600 × 900 fotoğrafın piksel koordinatlarında. */}
              <clipPath id={id+'mill'}>
                <path d="M94 900 L94 624 Q102 546 142 491 L159 484 354 475 413 342 415 334 443 333 444 286 529 286 530 333 551 335 554 348 592 456 697 447 Q738 443 754 489 Q808 622 757 784 L594 900Z" />
              </clipPath>
            </defs>
            <g transform="translate(55 -120) scale(.86)" clipPath={'url(#'+id+'mill)'}>
              <image href="/media/fabrika-degirmen-1600.webp" width="1600" height="900" />
            </g>
          </svg>
          <motion.div className={styles.front} style={{ y: still ? 0 : front }} />
          <motion.div className={styles.stream} style={{ scaleY: still ? 1 : flow }} />
          <motion.div className={styles.dust} style={{ x: still ? 0 : dust }} />
        </div>
      </div>
    </section>
  );
}
