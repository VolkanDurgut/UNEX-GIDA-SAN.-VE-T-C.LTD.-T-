'use client';

/**
 * GÖREV 008/F — Tasarım 2 (lacivert, sinematik, premium) ana sayfa.
 *
 * - Onaylı kurumsal metinler `translations.ts`'ten gelir (hero başlığı Caveat,
 *   "Lezzetin başladığı yerde", kalite, ihracat, "Her tarifin bir başlangıcı").
 * - Yeni arayüz etiketleri `premium-content.ts`'tedir.
 * - Görseller: gerçek drone videosu / tesis fotoğrafları + 008D4 paketindeki
 *   özgün dekoratif buğday ve un katmanları (gerçek tesis varlığı olarak
 *   sunulmaz, yalnızca dekoratif).
 * - Hareket: azaltılmış hareket tercihinde video yerine sabit fotoğraf,
 *   paralaks kapalı. Video, görünür değilken durur; kullanıcı durdurabilir.
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { products } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import { DURATION, EASE } from '@/lib/motion';
import { Reveal } from './motion-primitives';
import { Together } from './together';

const routes = {
  tr: { products: '/urunlerimiz', product: '/urunlerimiz/', quality: '/kalitemiz', export: '/ihracat', about: '/hakkimizda', contact: '/iletisim' },
  en: { products: '/en/products', product: '/en/products/', quality: '/en/quality', export: '/en/export', about: '/en/about', contact: '/en/contact' },
} as const;

function useIsMobile() {
  const [mobile, setMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return mobile;
}

function HeroMedia({ label, pauseLabel, playLabel }: { label: string; pauseLabel: string; playLabel: string }) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const showVideo = !reduce && !failed && mobile !== null;

  // Görünür değilken videoyu durdur (gereksiz çözümleme ve pil tüketimi olmasın).
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.1 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [showVideo, paused]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => undefined);
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <>
    <div className="ph-hero-media">
      {/* Sabit görsel her zaman altta: video yüklenemezse, otomatik oynatma
          engellenirse veya azaltılmış hareket tercih edilirse görünür kalır. */}
      <Image
        src={reduce ? '/media/dji0077-1920.webp' : '/media/hero-drone-poster.webp'}
        alt=""
        fill
        priority
        sizes="100vw"
        className="ph-hero-still"
      />
      {showVideo && (
        <video
          ref={videoRef}
          key={mobile ? 'm' : 'd'}
          className="ph-hero-video"
          src={mobile ? '/media/hero-drone-540.mp4' : '/media/hero-drone-1080.mp4'}
          poster="/media/hero-drone-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onError={() => setFailed(true)}
        />
      )}
    </div>
    {/* Düğme medya katmanının DIŞINDA: gölge katmanının altında kalıp
        tıklanamaz olmasın (WCAG 2.2.2 — otomatik hareketi durdurabilme). */}
    {showVideo && (
      <button type="button" className="ph-video-toggle" onClick={toggle} aria-label={paused ? playLabel : pauseLabel}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    )}
    </>
  );
}

export function PremiumHome({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang];
  const p = premiumContent[lang];
  const r = routes[lang];
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  // 2.5D katman paralaksı: arka ve ön katmanlar farklı hızda kayar.
  const yFar = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const yNear = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const yFlour = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTrack = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  const stripHref: Record<string, string> = {
    products: r.products,
    quality: r.quality,
    export: r.export,
    meeting: meetingHref(lang),
  };
  const pauseLabel = lang === 'en' ? 'Pause video' : 'Videoyu durdur';
  const playLabel = lang === 'en' ? 'Play video' : 'Videoyu oynat';

  return (
    <main className="premium-home">
      {/* ===== 1. Sinematik hero ===== */}
      <section className="ph-hero" ref={heroRef}>
        <HeroMedia label={p.hero.videoLabel} pauseLabel={pauseLabel} playLabel={playLabel} />
        <div className="ph-hero-shade" />
        <motion.img src="/premium/gv-01b-bugday-basaklari.webp" alt="" aria-hidden="true" className="ph-layer ph-wheat-left" style={{ y: yNear }} />
        <motion.img src="/premium/gv-01c-bugday-basagi.webp" alt="" aria-hidden="true" className="ph-layer ph-wheat-right" style={{ y: yFar }} />
        <motion.img src="/premium/gv-04-un-parcaciklari.webp" alt="" aria-hidden="true" className="ph-layer ph-flour-burst" style={{ y: yFlour }} />
        <motion.img src="/premium/gv-03-un-tepesi.webp" alt="" aria-hidden="true" className="ph-layer ph-flour-mound" />
        <div className="container ph-hero-content">
          <motion.p
            className="ph-eyebrow"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, delay: 0.1, ease: EASE }}
          >
            {p.hero.eyebrow}
          </motion.p>
          <motion.h1
            className="ph-hero-title"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            {t.home.hero.title}
          </motion.h1>
          <motion.p
            className="ph-hero-copy"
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
            <Link href={meetingHref(lang)} className="ph-btn ph-btn-ghost">
              <CalendarDays size={17} aria-hidden="true" /> {p.hero.meetingCta}
            </Link>
          </motion.div>
        </div>
      </section>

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
      <section className="ph-products">
        <motion.img src="/premium/gv-12a-bugday-dali.svg" alt="" aria-hidden="true" className="ph-products-motif" />
        <div className="container ph-products-grid">
          <Reveal className="ph-products-copy">
            <p className="ph-label">{p.products.eyebrow}</p>
            <h2 className="ph-h2">{t.products.title}</h2>
            <p className="ph-text">{t.products.text}</p>
            <Link href={r.products} className="ph-link">
              {t.home.products.cta} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="ph-products-stage">
            <div className="ph-products-track" ref={trackRef}>
              {products.map((product, index) => (
                <motion.div
                  key={product.slug}
                  className="ph-product"
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: DURATION.base, delay: index * 0.07, ease: EASE }}
                >
                  <Link href={`${r.product}${product.slug}`} className="ph-product-link">
                    <span className="ph-product-image">
                      <Image src={product.image ?? '/logo.png'} alt={product.name} fill sizes="(max-width: 760px) 40vw, 160px" />
                    </span>
                    <span className="ph-product-name">{product.name}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.img src="/premium/gv-02-bugday-taneleri.webp" alt="" aria-hidden="true" className="ph-grains" />
            <motion.img src="/premium/gv-03-un-tepesi.webp" alt="" aria-hidden="true" className="ph-flour-base" />
            <div className="ph-track-nav">
              <button type="button" onClick={() => scrollTrack(-1)} aria-label={t.home.about.prevAria}>
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => scrollTrack(1)} aria-label={t.home.about.nextAria}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. Üretim bandı (gerçek değirmen salonu) ===== */}
      <section className="ph-section">
        <div className="container">
          <Reveal className="ph-production">
            <div className="ph-production-photo">
              <Image src="/media/fabrika-degirmen-1600.webp" alt={p.production.photoAlt} fill sizes="(max-width: 900px) 100vw, 55vw" />
            </div>
            <div className="ph-production-copy">
              <p className="ph-label ph-label-light">{p.production.eyebrow}</p>
              <h2 className="ph-h2 ph-h2-light">
                {t.home.about.title} <em>{t.home.about.titleEm}</em>
              </h2>
              <p className="ph-text ph-text-light">{t.home.about.p1}</p>
              <p className="ph-text ph-text-light">{t.home.about.p2}</p>
              <Link href={r.about} className="ph-btn ph-btn-gold ph-btn-sm">
                {t.home.about.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <motion.img src="/premium/gv-01a-bugday-basagi.webp" alt="" aria-hidden="true" className="ph-production-wheat" />
          </Reveal>
        </div>
      </section>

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

      {/* ===== 6. Birlikte Büyüyoruz (onaylı mevcut bölüm) ===== */}
      <Together lang={lang} />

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
