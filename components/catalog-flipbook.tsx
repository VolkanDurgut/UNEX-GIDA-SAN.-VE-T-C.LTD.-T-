'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import HTMLFlipBook from 'react-pageflip';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';

// Portal'ın yalnızca istemci tarafında render edilmesini sağlamak için —
// aynı desen `wizard-modal.tsx`'te de kullanılıyor (bkz. oradaki not).
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const PAGE_COUNT = 11;
const PAGES = Array.from({ length: PAGE_COUNT }, (_, i) => `/katalog-sayfalar/sayfa-${String(i + 1).padStart(2, '0')}.jpg`);

/** `react-pageflip`'in dışa verdiği ref şekli — kütüphane `page-flip` paketine
 *  tip tanımı sağlamıyor, bu yüzden burada sadece kullandığımız metotları
 *  minimal şekilde tipliyoruz. */
interface PageFlipInstance {
  flipNext: () => void;
  flipPrev: () => void;
  turnToPage: (page: number) => void;
}
interface FlipBookRef {
  pageFlip: () => PageFlipInstance;
}

interface SizeBounds {
  width: number;
  height: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
}

/* İnline (katalog sayfasındaki yarım sütun) önizleme boyutu. */
const INLINE_SIZE: SizeBounds = { width: 520, height: 184, minWidth: 320, maxWidth: 960, minHeight: 113, maxHeight: 340 };
/* "Büyüt" modalındaki okuma boyutu — minWidth, modal konteynerinin olası
   en geniş haline göre (2×minWidth > konteyner) her zaman tek-sayfa modunda
   kalacak şekilde hesaplandı (bkz. page-flip kütüphanesinin orientation
   mantığı: blockWidth < minWidth*2 ise tek sayfa). */
const MODAL_SIZE: SizeBounds = { width: 900, height: 318, minWidth: 600, maxWidth: 1100, minHeight: 212, maxHeight: 389 };

const SHARED_SETTINGS = {
  size: 'stretch' as const,
  startZIndex: 0,
  drawShadow: true,
  flippingTime: 700,
  usePortrait: true,
  autoSize: true,
  maxShadowOpacity: 0.5,
  showCover: false,
  mobileScrollSupport: true,
  clickEventForward: true,
  useMouseEvents: true,
  swipeDistance: 30,
  showPageCorners: true,
  disableFlipByClick: false,
} as const;

/**
 * `react-pageflip`, `props.children`'ı DOĞRUDAN kendi dizisi olarak
 * dolaşıp her birine bir `ref` callback'i ekliyor (gerçek DOM düğümünü
 * yakalamak için) — bu yüzden sayfalar burada, bir alt bileşene
 * sarmalanmadan, DÜZ bir `<div>` DİZİSİ olarak üretiliyor. Bunu ayrı bir
 * React bileşenine (`<FlipPages />` gibi) çıkarmak, `ref`'in bir
 * fonksiyon bileşenine iliştirilmeye çalışılmasına ve kütüphanenin hiçbir
 * sayfayı yükleyememesine (boş/işlevsiz okuyucu) yol açar. */
function renderPages(sizes: string) {
  return PAGES.map((src) => (
    <div className="catalog-flip-page" key={src}>
      <Image src={src} alt="" fill sizes={sizes} style={{ objectFit: 'contain' }} />
    </div>
  ));
}

/**
 * Katalog sayfası — Faz 68 (düzeltme): gerçek sayfa-çevirme (flipbook)
 * okuyucu. Kataloğun PDF'teki 11 gerçek sayfası (public/katalog-sayfalar/
 * sayfa-01..11.jpg, PDF'ten pdftoppm ile üretildi — içerik birebir aynı,
 * sadece görüntüleme formatı) sitede, indirmeden, sayfa çevirme animasyonu
 * ile baştan sona okunabiliyor. İndirme merkezi paneli (metin + PDF linki)
 * olduğu gibi duruyor; bu sadece ek, tamamlayıcı bir okuma deneyimi.
 *
 * Not: PDF'in kapak (1) ve arka kapak (11) sayfaları tekli A4 yatay
 * oranında (~1.41:1), ama 2-10 arası sayfalar PDF'te zaten ÇİFT genişlikte
 * birer "yayılma" (spread, ~2.83:1) olarak tasarlanmış/dışa aktarılmış —
 * bu PDF'in kendi orijinal sayfa düzeni, bizim müdahalemiz değil. Kutu
 * oranını bu baskın (9/11 sayfa) geniş orana göre ayarlıyoruz; tekli kapak
 * sayfaları `object-fit: contain` sayesinde kırpılmadan, yanlarda hafif
 * boşlukla ortalanıyor — içerik hiçbir sayfada kırpılmıyor/kesilmiyor.
 *
 * Sayfadaki iki sütunlu yerleşimde okuma alanı sınırlı olduğu için, metnin
 * rahatça okunabilmesi adına bir "Büyüt" (tam ekrana yakın modal) seçeneği
 * eklendi — gerçek e-katalog okuyucularının (Issuu/Flipsnack vb.) hepsinde
 * bulunan standart bir affordance. Modal, inline okuyucunun kaldığı
 * sayfadan açılır; kapatıldığında inline okuyucu da aynı sayfaya senkronize
 * edilir.
 *
 * Modal, `createPortal` ile doğrudan `document.body`'ye render ediliyor —
 * sitedeki her sayfa `app/template.tsx`'teki geçiş animasyonu yüzünden bir
 * `motion.div` (`filter: blur(...)`) içinde mount oluyor ve bu, CSS'te
 * `position: fixed` torunlar için yeni bir "containing block" yaratıp
 * modalın viewport yerine o üst öğeye göre konumlanmasına yol açıyor —
 * aynı sorun ve çözüm `wizard-modal.tsx`'te zaten belgelenmiş.
 */
export function CatalogFlipbook({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].catalog;
  const mounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  const inlineRef = useRef<FlipBookRef | null>(null);
  const modalRef = useRef<FlipBookRef | null>(null);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const wasExpanded = useRef(false);

  const handleInlineFlip = useCallback((e: { data: number }) => setPage(e.data), []);
  const handleModalFlip = useCallback((e: { data: number }) => setPage(e.data), []);

  const inlinePrev = useCallback(() => inlineRef.current?.pageFlip().flipPrev(), []);
  const inlineNext = useCallback(() => inlineRef.current?.pageFlip().flipNext(), []);
  const modalPrev = useCallback(() => modalRef.current?.pageFlip().flipPrev(), []);
  const modalNext = useCallback(() => modalRef.current?.pageFlip().flipNext(), []);

  // Modal kapatıldığında, inline okuyucuyu modalda kalınan sayfaya getir.
  useEffect(() => {
    if (wasExpanded.current && !expanded) {
      inlineRef.current?.pageFlip().turnToPage(page);
    }
    wasExpanded.current = expanded;
  }, [expanded, page]);

  // Modal açıkken: Escape ile kapat, arka plan kaydırmasını engelle.
  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [expanded]);

  return (
    <div className="catalog-reader">
      <div className="catalog-reader-frame">
        <HTMLFlipBook
          ref={inlineRef as any}
          className="catalog-flipbook"
          style={{}}
          {...INLINE_SIZE}
          {...SHARED_SETTINGS}
          startPage={0}
          onFlip={handleInlineFlip}
        >
          {renderPages('(max-width: 900px) 90vw, 555px')}
        </HTMLFlipBook>

        <button type="button" className="catalog-reader-expand" onClick={() => setExpanded(true)} aria-label={t.expandAria}>
          <Maximize2 size={15} />
        </button>
      </div>

      <div className="catalog-reader-controls">
        <button type="button" className="catalog-reader-arrow" onClick={inlinePrev} aria-label={t.prevAria}>
          <ChevronLeft size={18} />
        </button>
        <span className="catalog-page-counter">
          {t.pageAria} {page + 1} / {PAGE_COUNT}
        </span>
        <button type="button" className="catalog-reader-arrow" onClick={inlineNext} aria-label={t.nextAria}>
          <ChevronRight size={18} />
        </button>
      </div>

      {mounted && expanded
        ? createPortal(
            <div className="catalog-modal-backdrop" onClick={() => setExpanded(false)}>
              <div className="catalog-modal" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="catalog-modal-close" onClick={() => setExpanded(false)} aria-label={t.closeAria}>
                  <X size={20} />
                </button>

                <HTMLFlipBook
                  ref={modalRef as any}
                  className="catalog-flipbook"
                  style={{}}
                  {...MODAL_SIZE}
                  {...SHARED_SETTINGS}
                  startPage={page}
                  onFlip={handleModalFlip}
                >
                  {renderPages('(max-width: 900px) 92vw, 1000px')}
                </HTMLFlipBook>

                <div className="catalog-reader-controls catalog-modal-controls">
                  <button type="button" className="catalog-reader-arrow" onClick={modalPrev} aria-label={t.prevAria}>
                    <ChevronLeft size={18} />
                  </button>
                  <span className="catalog-page-counter">
                    {t.pageAria} {page + 1} / {PAGE_COUNT}
                  </span>
                  <button type="button" className="catalog-reader-arrow" onClick={modalNext} aria-label={t.nextAria}>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
