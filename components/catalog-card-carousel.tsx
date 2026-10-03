'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { EASE } from '@/lib/motion';
import { translations, type Lang } from '@/lib/translations';

const IMAGES = [
  '/katalog-sayfa-lojistik.jpg',
  '/katalog-sayfa-deneyim.jpg',
  '/katalog-sayfa-urunler.jpg',
  '/katalog-sayfa-sertifika.jpg',
];

/** Masaüstü yuvaları: en öndeki (0) en üstte/solda, sona doğru kademeli
 *  olarak sağa/aşağıya kayıyor. `x`/`y` kullanıyoruz (top/left değil) —
 *  bunlar `transform` üzerinden GPU tarafından hızlandırılır, tarayıcıya
 *  her karede layout yeniden hesaplattırmaz (reflow yok, akıcı animasyon).
 *  Faz 68: her yuvaya ayrıca küçük bir `rotateY` eklendi — kartlar artık
 *  düz bir yığın değil, hafif 3B açılı bir "dijital sayfa destesi" gibi
 *  duruyor (e-katalog hissi). */
const SLOTS_DESKTOP = [
  { x: 0, y: 0, rotate: 3, rotateY: 0, zIndex: 4 },
  { x: 65, y: 58, rotate: 4, rotateY: -4, zIndex: 3 },
  { x: 130, y: 116, rotate: 5, rotateY: -6, zIndex: 2 },
  { x: 195, y: 174, rotate: 6, rotateY: -8, zIndex: 1 },
];

/** Küçük ekranlarda kart boyutu düştüğü için aralıklar orantılı küçültülür. */
const SLOTS_COMPACT = [
  { x: 0, y: 0, rotate: 3, rotateY: 0, zIndex: 4 },
  { x: 38, y: 35, rotate: 4, rotateY: -4, zIndex: 3 },
  { x: 76, y: 70, rotate: 5, rotateY: -6, zIndex: 2 },
  { x: 114, y: 105, rotate: 6, rotateY: -8, zIndex: 1 },
];

const AUTO_ADVANCE_MS = 2800;

/**
 * Katalog sayfası önizleme kartları: kataloğun kendi 4 gerçek sayfasından
 * oluşan, gezinilebilir bir "e-katalog" okuyucusu. Kartlar döngüsel olarak
 * otomatik yer değiştirir; kullanıcı ok tuşlarıyla veya alt kısımdaki nokta
 * göstergeleriyle istediği sayfaya manuel olarak da geçebilir (fare bu alan
 * üzerindeyken otomatik döngü duraklar — `about-carousel` ile aynı desen).
 */
export function CatalogCardCarousel({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].catalog;
  const reduce = useReducedMotion();
  // order[slotIndex] = hangi görsel o yuvada duruyor; order[0] = önde/aktif sayfa.
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const [compact, setCompact] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const check = () => setCompact(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (reduce || paused) return; // hareket azaltma veya kullanıcı etkileşimi sırasında döngüyü başlatma
    const id = setInterval(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const goNext = useCallback(() => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }, []);

  const goPrev = useCallback(() => {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }, []);

  const goTo = useCallback((imageIndex: number) => {
    setOrder((prev) => {
      const startIdx = prev.indexOf(imageIndex);
      if (startIdx <= 0) return prev;
      return [...prev.slice(startIdx), ...prev.slice(0, startIdx)];
    });
  }, []);

  const slots = compact ? SLOTS_COMPACT : SLOTS_DESKTOP;
  const activeImageIndex = order[0];

  return (
    <div className="catalog-reader" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="catalog-reader-frame">
        <div className="catalog-pages-grid">
          {IMAGES.map((src, imageIndex) => {
            const slotIndex = order.indexOf(imageIndex);
            const slot = slots[slotIndex];
            return (
              <motion.div
                key={src}
                className="catalog-page-card"
                animate={{ x: slot.x, y: slot.y, rotate: slot.rotate, rotateY: slot.rotateY, zIndex: slot.zIndex }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <Image src={src} alt="" width={900} height={636} />
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="catalog-reader-controls">
        <button type="button" className="catalog-reader-arrow" onClick={goPrev} aria-label={t.prevAria}>
          <ChevronLeft size={18} />
        </button>
        <div className="dots">
          {IMAGES.map((_, imageIndex) => (
            <button
              key={imageIndex}
              aria-label={`${t.pageAria} ${imageIndex + 1}`}
              className={imageIndex === activeImageIndex ? 'is-active' : ''}
              onClick={() => goTo(imageIndex)}
            />
          ))}
        </div>
        <button type="button" className="catalog-reader-arrow" onClick={goNext} aria-label={t.nextAria}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
