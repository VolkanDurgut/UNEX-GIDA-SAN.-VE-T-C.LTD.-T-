'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from './motion-primitives';
import { FlourDust } from './flour-dust';
import { EASE } from '@/lib/motion';
import { translations, type Lang } from '@/lib/translations';

function SettleItem({
  src,
  alt,
  style,
  delay,
}: {
  src: string;
  alt: string;
  style: React.CSSProperties;
  delay: number;
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className="floating-object"
      style={style}
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  );
}

export function Together({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].home.together;
  return (
    <section className="together section-padding">
      <FlourDust />
      <div className="wheat-glow" />
      <div className="container together-grid">
        <Reveal>
          <motion.div
            className="together-visual"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            <SettleItem
              src="/wheat-accent.png"
              alt="Buğday başağı"
              style={{ right: '2%', top: '8%', height: '72%', zIndex: 2 }}
              delay={0}
            />
            <SettleItem
              src="/baker-flour.png"
              alt="Baker Flour"
              style={{ left: '0%', bottom: 0, height: '82%', zIndex: 3 }}
              delay={0.1}
            />
            <SettleItem
              src="/multi-purpose-flour.png"
              alt="Multi-Purpose Flour"
              style={{ left: '36%', bottom: 0, height: '56%', zIndex: 4 }}
              delay={0.2}
            />
          </motion.div>
        </Reveal>

        <div className="together-copy">
          <Reveal delay={0.1}>
            <p className="eyebrow light">
              <span /> {t.eyebrow}
            </p>
            <h2>
              {t.title}
              <br />
              <em>{t.titleEm}</em>
            </h2>
          </Reveal>

          <RevealGroup className="value-list">
            {t.values.map((value, index) => (
              <RevealItem className="value-item" key={value}>
                <span>0{index + 1}</span>
                <Check size={16} />
                {value}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}