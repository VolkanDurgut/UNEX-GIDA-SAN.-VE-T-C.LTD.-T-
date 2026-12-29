'use client';

import { useId, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import { FlourPour, usePour } from './flour-pour';
import { Prose, TextReveal, Words } from './text-reveal';
import styles from './baking-story.module.css';

export function BakingStory({ lang }: { lang: Lang }) {
  const section = useRef<HTMLElement>(null);
  const id = useId();
  const en = lang === 'en';
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const target = useRef<HTMLDivElement>(null);
  const pour = usePour(target);
  // Un ekmeğin yerine ulaşınca ekmek kabarır.
  const loaf = useTransform(pour, [.55, 1], [.8, 1]);
  const bake = useTransform(pour, [.55, .85], [0, 1]);
  const pizza = useTransform(scrollYProgress, [.1, .56], [42, 0]);
  const pasta = useTransform(scrollYProgress, [.14, .6], [58, 0]);
  const pastry = useTransform(scrollYProgress, [.18, .64], [72, 0]);

  return (
    <section className={styles.story} ref={section} aria-labelledby={id}>
      <div className={styles.inner}>
        <TextReveal className={styles.copy}>
          {/* Kullanıcının metni (27.12.2026); aynen kullanılır. */}
          <h2 id={id}><Words>{en ? 'Flour Tailored' : 'Her Ürüne'}</Words> <em><Words gold from={2}>{en ? 'to Every Product' : 'Özel Un'}</Words></em></h2>
          <p><Prose>{en
            ? 'From bread and biscuits to croissants, pasta and noodles, we know that each product calls for its own flour properties. We develop our flours around your production process and the texture, volume and flavor you want in the finished product.'
            : 'Ekmekten bisküviye, kruvasandan makarna ve noodle’a kadar her ürünün kendine özgü un özelliklerine ihtiyaç duyduğunu biliyoruz. Unlarımızı, üretim sürecinize ve nihai üründe hedeflediğiniz doku, hacim ve lezzete göre geliştiriyoruz.'}</Prose></p>
        </TextReveal>
        <div className={styles.scene} aria-hidden="true">
          <div ref={target} className={styles.pour}><FlourPour part={2} width={1500} height={1200} className={styles.fill} progress={pour} /></div>
          <motion.div className={styles.pizza} style={{ x: pizza }} />
          <motion.div className={styles.loaf} style={{ scale: loaf, opacity: bake }} />
          <motion.div className={styles.pasta} style={{ y: pasta }} />
          <motion.div className={styles.pastry} style={{ y: pastry }} />
        </div>
      </div>
    </section>
  );
}
