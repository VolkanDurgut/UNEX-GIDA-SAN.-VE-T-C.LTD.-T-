'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import styles from './production-story.module.css';

export function ProductionStory({ lang }: { lang: Lang }) {
  const frame = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const en = lang === 'en';
  const copy = translations[lang].home.about;
  const production = premiumContent[lang].production;
  const Arrow = open ? ArrowUp : ArrowDown;
  return (
    <section id="production" className={styles.studio} aria-labelledby="mill-title">
      <div className={styles.layout}>
        <div ref={frame} className={styles.scene}>
          <div className={styles.panorama}>
            <Image fill src="/media/vals.webp" sizes="(max-width: 900px) 96vw, 58vw" alt={production.photoAlt} />
          </div>
          <motion.div className={styles.detail} style={{ y: reduced ? 0 : y }}>
            <Image fill src="/media/hat.webp" sizes="(max-width: 900px) 44vw, 24vw"
              alt={en ? 'Conveying lines in the mill' : 'Değirmendeki taşıma hatları'} />
          </motion.div>
        </div>
        <div className={styles.copy}>
          <p className={styles.label}>{production.eyebrow}</p>
          <h2 id="mill-title">{copy.title} <em>{copy.titleEm}</em></h2>
          <p>{copy.p1} {copy.p2}</p>
          <button type="button" aria-expanded={open} aria-controls="mill-details" onClick={() => setOpen(!open)}>
            {open ? (en ? 'Hide details' : 'Detayları kapat') : (en ? 'Explore the mill' : 'Üretimi keşfet')}
            <Arrow size={18} aria-hidden />
          </button>
        </div>
      </div>
      <div id="mill-details" hidden={!open}>
        {open && <div className={styles.inside}>
          <div>
            <h3>{en ? 'Inside the milling hall' : 'Vals salonunun içinde'}</h3>
            <p>{en ? 'The rollers break down the wheat kernels. The pipes above the machines carry the milled material between stages. From the glass control room, operators can follow the line on screen.'
              : 'Valslerde buğday taneleri silindirler arasında öğütülür. Makinelerin üzerindeki borular öğütülen ürünü aşamalar arasında taşır. Camlı kontrol odasından üretim hattı ekranlar üzerinden izlenebilir.'}</p>
          </div>
          <Image src="/media/kontrol.webp" width={1400} height={788} sizes="(max-width: 900px) 90vw, 50vw" alt={en ? 'Control room overlooking the roller mills' : 'Vals salonuna bakan kontrol odası'} />
        </div>}
      </div>
    </section>
  );
}
