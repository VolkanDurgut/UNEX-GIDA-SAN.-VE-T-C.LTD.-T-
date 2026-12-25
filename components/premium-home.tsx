'use client';

/**
 * GÖREV 008/F — Tasarım 2 (lacivert, sinematik, premium) ana sayfa.
 *
 * - Onaylı kurumsal metinler `translations.ts`'ten gelir (hero başlığı Caveat,
 *   "Lezzetin başladığı yerde", kalite, ihracat, "Her tarifin bir başlangıcı").
 * - Yeni arayüz etiketleri `premium-content.ts`'tedir.
 * - Görseller: gerçek tesis fotoğrafları + 008D4 paketindeki
 *   özgün dekoratif buğday ve un katmanları (gerçek tesis varlığı olarak
 *   sunulmaz, yalnızca dekoratif).
 * - Azaltılmış harekette paralaks kapalı.
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ChevronsDown } from 'lucide-react';
import shelf from './product-showcase.module.css';
import { products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import { DURATION, EASE } from '@/lib/motion';
import { MeetingInvite } from './meeting-invite';
import { WhatsappFloat } from './whatsapp-float';
import { ExportStory } from './export-story';
import { QualityStory } from './quality-story';
import { ProductionStory } from './production-story';
import hero from './home-hero.module.css';
import { MillingStory } from './milling-story';
import { DoughStory } from './dough-story';
import { BakingStory } from './baking-story';

const routes = {
  tr: { products: '/urunlerimiz', product: '/urunlerimiz/', quality: '/uretim#kalite', export: '/ihracat', about: '/hakkimizda', contact: '/iletisim' },
  en: { products: '/en/products', product: '/en/products/', quality: '/en/production#kalite', export: '/en/export', about: '/en/about', contact: '/en/contact' },
} as const;


export function PremiumHome({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang];
  const p = premiumContent[lang];
  const r = routes[lang];
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      const limit = track.scrollWidth - track.clientWidth;
      setPosition(limit > 0 ? Math.min(1, Math.max(0, track.scrollLeft / limit)) : 0);
    };
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener('scroll', sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', sync);
    };
  }, []);
  const scrollTrack = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = track.children[1]?.getBoundingClientRect().left - track.children[0]?.getBoundingClientRect().left;
    if (!step) return;
    const offset = track.scrollLeft / step;
    const next = dir === 1 ? Math.floor(offset + .01) + 1 : Math.ceil(offset - .01) - 1;
    track.scrollTo({ left: next * step, behavior: reduce ? 'instant' : 'smooth' });
  };

  const stripHref: Record<string, string> = {
    products: r.products,
    quality: r.quality,
    export: r.export,
    meeting: meetingHref(lang),
  };
  return (
    <main className="premium-home">
      {/* ===== 1. Sinematik hero ===== */}
      <section
        className={`ph-hero ph-hero-g2 ${hero.hero}`}
        ref={heroRef}
      >
        <div className={hero.scene}>
          <Image src="/media/bugday-tarlasi.webp" alt="" fill priority sizes="(max-width: 900px) 210vw, 120vw" />
        </div>
        <div className={`ph-hero-shade ${hero.shade}`} />
        <button className="ph-down" aria-label={lang === 'en' ? 'Scroll down' : 'Aşağı kaydır'}
          onClick={() => heroRef.current?.nextElementSibling?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })}>
          <ChevronsDown size={36} />
        </button>
        <div className={`ph-hero-content ${hero.copy}`}>
          <motion.h1
            className="ph-hero-title"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            {t.home.hero.title}
          </motion.h1>
          <motion.p
            className="ph-hero-copy ph-home-copy"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, delay: 0.35, ease: EASE }}
          >
            {t.home.hero.text}
          </motion.p>
          <motion.div
            className="ph-actions"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, delay: 0.5, ease: EASE }}
          >
            <Link href={r.products} className="ph-btn ph-btn-gold">
              {t.home.hero.cta} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      <MillingStory lang={lang} />
      <DoughStory lang={lang} />
      <BakingStory lang={lang} />

      {/* ===== 2. Dört ikonlu yönlendirme şeridi ===== */}
      <section className="ph-strip" aria-label={lang === 'en' ? 'Quick links' : 'Hızlı bağlantılar'}>
        <div className="container ph-strip-grid">
          {p.strip.map((item) => (
            <Link key={item.key} href={stripHref[item.key]} className="ph-strip-item">
              <motion.img src={item.icon} alt="" aria-hidden="true" width={44} height={44} />
              <span>
                <strong>{item.title}</strong>
                <small>{item.text}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== 3. Ürün koleksiyonu ===== */}
      <section className={shelf.showcase} aria-labelledby="flour-title">
        <div className={shelf.intro}>
          <h2 id="flour-title">{t.products.title}</h2>
          <div>
            <p>{t.products.text}</p>
            <Link href={r.products}>{t.home.products.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className={shelf.track} ref={trackRef} id="flour-track">
          {products.map(product => (
            <Link key={product.slug} href={r.product + product.slug} className={shelf.product}>
              <span className={shelf.pack}>
                <Image src={product.image ?? '/logo.png'} fill unoptimized alt="" />
              </span>
              <span>{product.name}</span>
            </Link>
          ))}
        </div>
        <div className={shelf.controls}>
          <div className={shelf.rail} aria-hidden="true">
            <span style={{ transform: 'translateX(' + position * 200 + '%)' }} />
          </div>
          <button type="button" aria-controls="flour-track" disabled={position < .001}
            aria-label={lang === 'en' ? 'Previous product' : 'Önceki ürün'} onClick={() => scrollTrack(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" aria-controls="flour-track" disabled={position > .999}
            aria-label={lang === 'en' ? 'Next product' : 'Sonraki ürün'} onClick={() => scrollTrack(1)}>
            <ChevronRight />
          </button>
        </div>
      </section>

      <ProductionStory lang={lang} />

      <QualityStory lang={lang} href={r.quality} />
      <ExportStory lang={lang} href={r.export} />

      <MeetingInvite lang={lang} contactHref={r.contact} />
      <WhatsappFloat lang={lang} className="whatsapp-float-home" />
    </main>
  );
}
