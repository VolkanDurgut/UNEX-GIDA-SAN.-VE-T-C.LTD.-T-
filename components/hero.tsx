'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FlourDust } from './flour-dust';
import { translations, type Lang } from '@/lib/translations';
import { DURATION, EASE } from '@/lib/motion';

export function Hero({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].home.hero;
  const productsHref = lang === 'en' ? '/en/products' : '/urunlerimiz';
  return (
    <section className="hero">
      <div className="hero-bg">
        <Image src="/media/anasayfa/eski-kapak.jpg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="hero-shade" />
            <FlourDust />
      <div className="hero-fade-bottom" />
      <div className="container hero-content">
        <motion.h1
          className="hero-script"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        >
          {t.title}
        </motion.h1>
        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.base, delay: 0.3, ease: EASE }}
        >
          {t.text}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.base, delay: 0.6, ease: EASE }}
        >
          <Link href={productsHref} className="button button-gold">
            {t.cta} <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>
      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div />
      </div>
    </section>
  );
}