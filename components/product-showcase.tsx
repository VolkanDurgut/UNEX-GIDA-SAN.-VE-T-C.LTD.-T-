'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { bagImage, flourName, mainProducts } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import shelf from './product-showcase.module.css';

const routes = {
  tr: { products: '/urunlerimiz', product: '/urunlerimiz/' },
  en: { products: '/en/products', product: '/en/products/' },
} as const;

/**
 * Altı çuvallı ürün vitrini. 27.12.2026'da kullanıcı isteğiyle ana sayfadan çıkarıldı;
 * silinmemesi istendiği için burada aynen duruyor. Kullanmak için: <ProductShowcase lang={lang} />
 */
export function ProductShowcase({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const r = routes[lang];
  const reduce = useReducedMotion();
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

  return (
    <section className={shelf.showcase} aria-labelledby="flour-title">
      <div className={shelf.intro}>
        <h2 id="flour-title">{t.products.title}</h2>
        <div>
          <p>{t.products.text}</p>
          <Link href={r.products}>{t.home.products.cta} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className={shelf.track} ref={trackRef} id="flour-track">
        {mainProducts.map(product => (
          <Link key={product.slug} href={r.product + product.slug} className={shelf.product}>
            <span className={shelf.pack}>
              <Image src={bagImage(product.slug, lang)} fill unoptimized alt="" />
            </span>
            <span>{flourName(product, lang)}</span>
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
  );
}
