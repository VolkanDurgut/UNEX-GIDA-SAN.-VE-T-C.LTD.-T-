'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { CalendarClock, Wheat, Globe } from 'lucide-react';
import { stats } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { DURATION, EASE, STAGGER } from '@/lib/motion';

const ICONS = [CalendarClock, Wheat, Globe];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (inView) {
      // Sabit süreli 'easeOut' eğrisi yerine gerçek bir kütle-yay-sönüm
      // (mass-spring-damper) simülasyonu: stiffness/damping oranı tam
      // "kritik sönüm" noktasında (damping = 2·√(stiffness·mass)) — sayı
      // hedefi AŞMADAN (geri sayıma düşmeden), ama sabit bir eğriden daha
      // "fiziksel" ve organik hissettiren bir ivmeyle yerine oturuyor.
      const controls = animate(count, value, { type: 'spring', stiffness: 90, damping: 19, mass: 1 });
      return () => controls.stop();
    }
  }, [inView, value, count]);

  return (
    <strong ref={ref}>
      <motion.span>{rounded}</motion.span>
    </strong>
  );
}

export function Stats({ lang = 'tr' }: { lang?: Lang }) {
  const labels = translations[lang].stats;
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map(({ value, suffix }, index) => {
          const Icon = ICONS[index];
          const label = labels[index]?.label ?? '';
          return (
            <motion.div
              className="stat"
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: DURATION.base, delay: index * STAGGER, ease: EASE }}
            >
              {Icon ? (
                <div className="stat-icon">
                  <Icon size={22} />
                </div>
              ) : null}
              <div className="stat-value">
                <Counter value={value} />
                <span className="stat-suffix">{suffix[lang]}</span>
              </div>
              <span className="stat-label">{label}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}