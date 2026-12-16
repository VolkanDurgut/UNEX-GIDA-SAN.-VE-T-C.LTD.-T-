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
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, ChevronsDown } from 'lucide-react';
import shelf from './product-showcase.module.css';
import { products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import { DURATION, EASE } from '@/lib/motion';
import { Reveal } from './motion-primitives';
import { ProductionStory } from './production-story';
import { MillingStory } from './milling-story';
import { DoughStory } from './dough-story';
import { BakingStory } from './baking-story';

const routes = {
  tr: { products: '/urunlerimiz', product: '/urunlerimiz/', quality: '/kalitemiz', export: '/ihracat', about: '/hakkimizda', contact: '/iletisim' },
  en: { products: '/en/products', product: '/en/products/', quality: '/en/quality', export: '/en/export', about: '/en/about', contact: '/en/contact' },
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
        className="ph-hero ph-hero-g2"
        ref={heroRef}
      >
        <div className="ph-hero-media">
          <div className="ph-shot" aria-hidden="false">
            <Image src="/media/fabrika.webp" alt="" fill priority unoptimized className="ph-hero-still" />
          </div>
        </div>
        <div className="ph-hero-shade" />
        <button className="ph-down" aria-label={lang === 'en' ? 'Scroll down' : 'Aşağı kaydır'}
          onClick={() => heroRef.current?.nextElementSibling?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })}>
          <ChevronsDown size={36} />
        </button>
        <div className="container ph-hero-content">
          <motion.h1
            className="ph-hero-title"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            {t.home.hero.title}
          </motion.h1>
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

      {/* ===== 5. Kalite ve dünya pazarları ===== */}
      <section className="ph-section ph-section-tight">
        <div className="container ph-duo">
          <Reveal className="ph-card ph-card-quality">
            <div className="ph-card-photo">
              <Image src="/media/fabrika-laboratuvar-1600.webp" alt={p.quality.photoAlt} fill sizes="(max-width: 900px) 100vw, 25vw" />
            </div>
            <div className="ph-card-copy">
              <p className="ph-label">{p.quality.eyebrow}</p>
              <h3 className="ph-h3">
                {t.quality.title} <em>{t.quality.titleEm}</em>
              </h3>
              <p className="ph-text ph-text-sm">{t.quality.text}</p>
              <Link href={r.quality} className="ph-link">
                {p.quality.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal className="ph-card ph-card-export" delay={0.1}>
            <div className="ph-card-photo ph-card-map">
              <Image src="/export-network-map-transparent.png" alt={p.export.mapAlt} fill sizes="(max-width: 900px) 100vw, 25vw" />
            </div>
            <div className="ph-card-copy">
              <p className="ph-label ph-label-light">{p.export.eyebrow}</p>
              <h3 className="ph-h3 ph-h2-light">
                {t.exportPage.title} <em>{t.exportPage.titleEm}</em>
              </h3>
              <p className="ph-text ph-text-sm ph-text-light">{t.exportPage.text}</p>
              <Link href={r.export} className="ph-link ph-link-light">
                {p.export.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== 7. Birlikte çalışalım — görüşme çağrısı ===== */}
      <section className="ph-section ph-section-cta">
        <div className="container">
          <Reveal className="ph-cta">
            <motion.img src="/premium/gv-01b-bugday-basaklari.webp" alt="" aria-hidden="true" className="ph-cta-wheat" />
            <span className="ph-cta-icon" aria-hidden="true">
              <CalendarDays size={30} />
            </span>
            <h2 className="ph-cta-title">
              {t.home.statement.title} <em>{t.home.statement.titleEm}</em>
            </h2>
            <div className="ph-cta-actions">
              <Link href={meetingHref(lang)} className="ph-btn ph-btn-gold">
                <CalendarDays size={17} aria-hidden="true" /> {p.cta.meeting}
              </Link>
              <Link href={r.contact} className="ph-btn ph-btn-ghost">
                {p.cta.contact} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
