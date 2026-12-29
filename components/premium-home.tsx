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

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import { DURATION, EASE } from '@/lib/motion';
import { WhatsappFloat } from './whatsapp-float';
import { ExportStory } from './export-story';
import { QualityStory } from './quality-story';
import { ProductionStory } from './production-story';
import hero from './home-hero.module.css';
import { HeroPullback } from './hero-pullback';
import { AboutPurpose } from './about-purpose';
import { HomeStory } from './home-story';
import { HomeChairman } from './chairman-message';
import { MillingStory } from './milling-story';
import { DoughStory } from './dough-story';
import { BakingStory } from './baking-story';

const routes = {
  tr: { products: '/urunlerimiz', quality: '/uretim#kalite', export: '/ihracat' },
  en: { products: '/en/products', quality: '/en/production#kalite', export: '/en/export' },
} as const;


export function PremiumHome({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang];
  const p = premiumContent[lang];
  const r = routes[lang];

  const stripHref: Record<string, string> = {
    products: r.products,
    // Şerit, üretim sayfasının başına gider; kalite politikasına yalnızca kalite bölümü bağlanır.
    quality: r.quality.split('#')[0],
    export: r.export,
    meeting: meetingHref(lang),
  };
  return (
    <main className="premium-home">
      {/* ===== 1. Sinematik hero ===== */}
      <section
        className={`ph-hero ph-hero-g2 ${hero.hero}`}
      >
        <div className={hero.scene}>
          <Image src="/media/anasayfa/fabrika-gun-batimi.webp" alt="" fill priority quality={88} sizes="max(100vw, 125vh)" />
        </div>
        <div className={`ph-hero-shade ${hero.shade}`} />
        <div className={`ph-hero-content ${hero.copy}`}>
          <h1 className="ph-hero-title">
            <span>{t.home.hero.motto[0]}</span> <span>{t.home.hero.motto[1]}</span>
          </h1>
          <p className={hero.intro}>{t.home.hero.intro}</p>
          <a href="#about-story" className="ph-btn ph-btn-gold">
            {t.home.hero.about} <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <HeroPullback focus={[.485, .403]} />

      <HomeStory lang={lang} />
      <HomeChairman lang={lang} />
      <AboutPurpose lang={lang} />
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

      <ProductionStory lang={lang} />

      <QualityStory lang={lang} href={r.quality} />
      <ExportStory lang={lang} href={r.export} />

      <WhatsappFloat lang={lang} className="whatsapp-float-home" />
    </main>
  );
}
