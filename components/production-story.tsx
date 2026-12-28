'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import styles from './production-story.module.css';

export function ProductionStory({ lang }: { lang: Lang }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const en = lang === 'en';
  const production = premiumContent[lang].production;
  return (
    <section id="production" className={styles.studio} aria-labelledby="mill-title">
      <div className={styles.layout}>
        <div ref={frame} className={styles.scene}>
          <div className={styles.panorama}>
            <Image fill src="/media/fabrika-turu/vals.webp" quality={88} sizes="(max-width: 900px) 120vw, 64vw" alt={production.photoAlt} />
          </div>
          <motion.div className={styles.detail} style={{ y: reduced ? 0 : y }}>
            <Image fill src="/media/fabrika-turu/kontrol.webp" quality={88} sizes="(max-width: 900px) 70vw, 36vw"
              alt={en ? 'Control room overlooking the roller mills' : 'Vals salonuna bakan kontrol odası'} />
          </motion.div>
        </div>
        <div className={styles.copy}>
          <p className={styles.label}>{production.eyebrow}</p>
          <h2 id="mill-title">{production.title} <em>{production.titleEm}</em></h2>
          <p>{production.text}</p>
          <Link href={en ? '/en/factory-tour' : '/fabrika-turu'}>
            {production.cta}
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
