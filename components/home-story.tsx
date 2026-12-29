'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Prose, TextReveal, Words } from './text-reveal';
import s from './home-story.module.css';

/** Sayı ekrana girince sayar. Görünmez son değer yeri sabit tutar; ekran okuyucu yalnızca son değeri duyar. */
function Counter({ value, lang }: { value: number; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 1, margin: '0px 0px -14% 0px' });
  const reduced = useReducedMotion();
  const format = (n: number) => Math.round(n).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US');

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    const write = (n: number) => { node.textContent = Math.round(n).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US'); };
    if (!seen) {
      write(0);
      return;
    }
    const controls = animate(0, value, { duration: 2, ease: [0.3, 0, 0.2, 1], onUpdate: write });
    return () => controls.stop();
  }, [seen, reduced, value, lang]);

  return (
    <span className={s.counter}>
      <span className={s.final}>{format(value)}</span>
      <span ref={ref} aria-hidden>{format(value)}</span>
    </span>
  );
}

/** Ana sayfa, "Unex’i tanıyın": kısa tanıtım, tesis fotoğrafı, dört rakam ve Hakkımızda bağlantısı. */
export function HomeStory({ lang }: { lang: Lang }) {
  const { about, home, nav } = translations[lang];
  const { paragraphs, figures, photoAlt } = home.story;
  return (
    <section id="about-story" className={s.story} aria-labelledby="about-story-title">
      <TextReveal className={s.copy}>
        <h2 id="about-story-title"><Words>{about.sectionTitle}</Words> <em><Words gold from={about.sectionTitle.split(' ').length}>{about.sectionTitleEm}</Words></em></h2>
        {paragraphs.map((text) => <p key={text}><Prose>{text}</Prose></p>)}
      </TextReveal>
      <div className={s.photo}>
        <Image src="/media/anasayfa/tesis-gunduz.webp" width={3840} height={2440} quality={88} sizes="(max-width: 700px) 150vw, 1440px" alt={photoAlt} />
      </div>
      <dl className={s.figures}>
        {figures.map(({ value, plus, unit, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><Counter value={value} lang={lang} />{plus && '+'} <small>{unit}</small></dd>
          </div>
        ))}
      </dl>
      <Link href={lang === 'tr' ? '/hakkimizda' : '/en/about'} className={`ph-link ${s.link}`}>
        {nav.about}<ArrowRight size={17} aria-hidden />
      </Link>
    </section>
  );
}
