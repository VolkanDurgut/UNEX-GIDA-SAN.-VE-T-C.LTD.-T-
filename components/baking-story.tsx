'use client';

import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Lang } from '@/lib/translations';
import { Prose, TextReveal, Words } from './text-reveal';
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
        <TextReveal className={styles.copy}>
          {/* Kullanıcının metni (27.12.2026); aynen kullanılır. */}
          <h2 id={id}><Words>{en ? 'Flour Tailored' : 'Her Ürüne'}</Words> <em><Words gold from={2}>{en ? 'to Every Product' : 'Özel Un'}</Words></em></h2>
          <p><Prose>{en
            ? 'From bread and biscuits to croissants, pasta and noodles, we know that each product calls for its own flour properties. We develop our flours around your production process and the texture, volume and flavor you want in the finished product.'
            : 'Ekmekten bisküviye, kruvasandan makarna ve noodle’a kadar her ürünün kendine özgü un özelliklerine ihtiyaç duyduğunu biliyoruz. Unlarımızı, üretim sürecinize ve nihai üründe hedeflediğiniz doku, hacim ve lezzete göre geliştiriyoruz.'}</Prose></p>
        </TextReveal>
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
