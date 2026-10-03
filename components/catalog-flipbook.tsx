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

/* Kataloğun 2-10. sayfaları PDF'te zaten ÇİFT genişlikte birer "yayılma"
   (spread) olarak tasarlanmış (bkz. aşağıdaki bileşen notu) — kutu oranı bu
   baskın (9/11 sayfa) orana göre sabitlendi. */
const PAGE_RATIO = 3508 / 1241; // ≈ 2.8267

const MIN_INLINE_WIDTH = 240;
const MIN_MODAL_WIDTH = 240;

function sizeForWidth(width: number, min: number): SizeBounds {
  const w = Math.max(min, Math.round(width));
  const h = Math.round(w / PAGE_RATIO);
  // page-flip, `UI` kurucusunda `minWidth`/`minHeight` değerini bir kez
  // CSS `min-width`/`min-height` olarak DOM'a yazıyor ve bunu asla
  // güncellemiyor (bkz. aşağıdaki `useMeasuredWidth` notu) — bu yüzden
  // minWidth/maxWidth'i, ölçülen konteyner genişliğinin KENDİSİNE
  // (küçük bir toleransla) sabitliyoruz: böylece hem CSS taşması hiç
  // oluşmaz (min değer konteynerden büyük olamaz) hem de `blockWidth <
  // minWidth*2` koşulu her zaman doğru kalıp okuyucu asla 2 sayfalı
  // ("landscape") moda geçmez — her sayfa (zaten birer yayılma) tek
  // başına, konteynerin tam genişliğinde gösterilir.
  return { width: w, height: h, minWidth: w - 2, maxWidth: w + 2, minHeight: h - 2, maxHeight: h + 2 };
}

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
 * `react-pageflip`, kurulum anında `page-flip`'in `UI` sınıfı aracılığıyla
 * konteyner elemanına BİR KEZ `min-width`/`max-width` CSS'i yazıyor (ayarda
 * verilen `minWidth`/`maxWidth`'e göre) ve bunu sonradan ASLA
 * güncellemiyor — `pageFlip().update()` bile sadece dahili çizim
 * matematiğini (boundsRect/orientation) yeniden hesaplıyor, bu statik
 * CSS'e dokunmuyor (kaynağı okunarak doğrulandı: `page-flip/src/UI/UI.ts`
 * kurucusu, `page-flip/src/Render/Render.ts` `update()`). Bu site artık
 * ekranın yarısını kaplayan, viewport genişliğine göre değişen bir
 * konteynerde render edildiğinden, sabit bir `minWidth` tasarım
 * sabiti seçmek — konteyner o sabitten daha dar olduğu her an — okuyucunun
 * kendi çerçevesinin dışına taşmasına yol açıyordu (bkz. CLAUDE.md'deki
 * ders). Çözüm: konteynerin GERÇEK genişliğini `ResizeObserver` ile ölçüp,
 * `<HTMLFlipBook>`'u her anlamlı genişlik değişiminde `key` ile YENİDEN
 * KURARAK (bkz. bileşen gövdesindeki `key={...}` kullanımı) `minWidth`'i
 * her zaman o anki konteyner genişliğine eşitliyoruz — böylece CSS tabanı
 * hiçbir zaman konteynerden büyük olamıyor (taşma yok) ve `blockWidth <
 * minWidth*2` koşulu da her zaman doğru kalıyor (okuyucu hep tek-sayfa
 * modunda, asla 2 sayfalı "landscape" moda geçmiyor). */
function useMeasuredWidth(ref: React.RefObject<HTMLDivElement | null>, fallback: number) {
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    let frame = 0;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const next = entry.contentRect.width;
      // Gürültüyü/mikro-salınımları azaltmak için bir animasyon karesi
      // geciktir ve 4px'in altındaki değişiklikleri (yeniden kurmaya değmez)
      // yok say.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setWidth((prev) => (Math.abs(prev - next) >= 4 ? next : prev));
      });
    });
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [ref]);

  return width;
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
  const frameRef = useRef<HTMLDivElement | null>(null);
  const modalFrameRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const wasExpanded = useRef(false);

  // Konteynerlerin gerçek genişliğini ölç; okuyucu bu genişliğe göre
  // yeniden kurulacak (bkz. `useMeasuredWidth` üstündeki not).
  const inlineWidth = useMeasuredWidth(frameRef, 600);
  const modalWidth = useMeasuredWidth(modalFrameRef, 900);
  const inlineSize = sizeForWidth(inlineWidth, MIN_INLINE_WIDTH);
  const modalSize = sizeForWidth(modalWidth, MIN_MODAL_WIDTH);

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
      <div className="catalog-reader-frame" ref={frameRef}>
        <HTMLFlipBook
          key={`inline-${inlineSize.width}`}
          ref={inlineRef as any}
          className="catalog-flipbook"
          style={{}}
          {...inlineSize}
          {...SHARED_SETTINGS}
          startPage={page}
          onFlip={handleInlineFlip}
        >
          {renderPages('(max-width: 900px) 90vw, 48vw')}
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

                <div className="catalog-modal-frame" ref={modalFrameRef}>
                  <HTMLFlipBook
                    key={`modal-${modalSize.width}`}
                    ref={modalRef as any}
                    className="catalog-flipbook"
                    style={{}}
                    {...modalSize}
                    {...SHARED_SETTINGS}
                    startPage={page}
                    onFlip={handleModalFlip}
                  >
                    {renderPages('(max-width: 900px) 92vw, 1000px')}
                  </HTMLFlipBook>
                </div>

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
