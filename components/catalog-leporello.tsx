'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ChevronLeft, ChevronRight, Download, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CATALOG_PDF, catalogPages, leafSrc } from '@/lib/catalog-pages';
import { translations, type Lang } from '@/lib/translations';
import s from './catalog-leporello.module.css';

const LAST = catalogPages.length - 1;
const LEAVES = catalogPages.flatMap((page) => page.leaves);
const RATIO = 842 / 595.3;
// Kameranın durduğu yer, yaprak biriminde: çift sayfada iki yaprağın ortası.
const centers = catalogPages.map(({ leaves }) => (leaves[0] + leaves[leaves.length - 1] + 1) / 2);

// Açılışta havada duran yapraklar: ekrandaki yeri (merkeze göre, ekran oranı), boyu ve x, y, z dönüşü.
type Float = [x: number, y: number, size: number, rx: number, ry: number, rz: number];
const wide: Float[] = [
  [.0, .4, .46, -10, -10, -3], [-.4, -.27, .42, 10, 24, -7], [.385, -.275, .37, 6, -28, 8], [-.24, .35, .3, -14, 16, 6], [.44, .06, .42, 0, -30, -5],
  [-.455, .07, .36, 4, 32, 6], [.245, .36, .32, -12, -14, -7], [-.2, -.31, .24, 14, 14, 9], [.19, -.32, .23, 10, -18, -10], [-.425, .4, .4, -10, 24, -8],
  [.44, .41, .36, -14, -22, 9], [.0, -.6, .3, 18, 4, 3], [-.62, -.12, .4, 0, 30, 4], [.64, -.16, .42, 0, -30, -4], [-.3, -.62, .4, 20, 10, 6],
  [.32, -.64, .4, 20, -10, -6], [-.64, .3, .4, -8, 26, 8], [.66, .3, .4, -8, -26, -8], [-.1, .7, .4, -20, 8, -4], [.36, .72, .4, -20, -12, 4],
];
const tall: Float[] = [
  [.0, .335, .5, -8, -14, -3], [-.33, -.3, .34, 8, 24, -7], [.32, -.335, .32, 6, -26, 8], [-.44, .24, .3, -8, 24, 7], [.44, .22, .3, -6, -26, -8],
  [.0, -.375, .24, 14, 6, 3], [-.36, .43, .3, -14, 18, -6], [.38, .43, .3, -14, -20, 6], [-.62, -.05, .3, 0, 30, 4], [.62, -.05, .3, 0, -30, -4],
  [-.2, .6, .3, -14, 10, 4], [.3, .6, .3, -14, -10, -4], [-.3, -.6, .3, 14, 10, 4], [.3, -.6, .3, 14, -10, -4], [-.7, .3, .3, 0, 24, 6],
  [.7, .3, .3, 0, -24, -6], [-.7, -.3, .3, 0, 24, -6], [.7, -.3, .3, 0, -24, 6], [0, .72, .3, -20, 0, 3], [0, -.72, .3, 20, 0, -3],
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Katalog: açılışta yapraklar havada durur; kaydırdıkça birleşip akordeon katlı broşüre döner ve ekran boyunca akar.
 *  Bir sayfaya tıklanınca okuma görünümü açılır. Azaltılmış harekette sayfalar alt alta durur. */
export function CatalogLeporello({ lang }: { lang: Lang }) {
  const t = translations[lang].catalog;
  const en = lang === 'en';
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [reading, setReading] = useState<number | null>(null);

  useEffect(() => {
    const section = root.current;
    const stage = section?.querySelector<HTMLElement>('[data-stage]');
    if (!section || !stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const leaves = [...stage.querySelectorAll<HTMLElement>('[data-leaf]')];
    const shades = leaves.map((leaf) => leaf.querySelector<HTMLElement>('[data-shade]')!);
    const intro = stage.querySelector<HTMLElement>('[data-intro]')!;
    const bar = stage.querySelector<HTMLElement>('[data-bar]')!;
    let position = -1;
    let frame = 0;
    let before = 0;
    let shown = -1;
    let entered = 0;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };

    const draw = (at: number) => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const small = W <= 900;
      const h = small ? Math.min(H * .5, W * 1.16) : Math.min(H * .6, W * .295);
      const w = h * RATIO;
      const index = Math.min(LAST - 1, Math.floor(at));
      const c = mix(centers[index], centers[index + 1], at - index);
      const angles = leaves.map((_, i) => (i % 2 ? 1 : -1) * 64 * smooth(clamp((Math.abs(i + .5 - c) - .55) / 1.5)));
      const xs = [0];
      const zs = [0];
      angles.forEach((angle, i) => {
        const r = (angle * Math.PI) / 180;
        xs.push(xs[i] + w * Math.cos(r));
        zs.push(zs[i] - w * Math.sin(r));
      });
      const k = Math.min(leaves.length - 1, Math.floor(c));
      const cx = mix(xs[k], xs[k + 1], c - k);
      const cz = mix(zs[k], zs[k + 1], c - k);
      const rise = -H * (small ? .06 : .035);
      const arrive = 1 - (1 - entered) ** 3;
      leaves.forEach((leaf, i) => {
        // Yapraklar art arda yola çıkar: önce ilk görünecek olanlar.
        const join = smooth(clamp((at - .06 - Math.min(9, Math.abs(i - 1.5)) * .022) / .68));
        const [fx, fy, size, rx, ry, rz] = (small ? tall : wide)[i];
        const scale = size * mix(.55, 1, arrive);
        const drift = (1 - join) * size;
        const fxs = fx * mix(.25, 1, arrive) * W - pointer.x * W * .05 * drift;
        const fys = fy * mix(.25, 1, arrive) * H - pointer.y * H * .05 * drift;
        const left = (fxs / scale) - w / 2;
        const top = (fys + H * .04) / scale - H * .04;
        const x = mix(left, xs[i] - cx, join);
        const y = mix(top, rise, join);
        const z = mix(2100 * (1 - 1 / scale), zs[i] - cz, join) + Math.sin(join * Math.PI) * (i % 2 ? -260 : 160);
        const far = Math.abs(x) > W * 2.4 && join === 1;
        leaf.style.visibility = far ? 'hidden' : 'visible';
        if (far) return;
        const turn = mix(ry + pointer.x * 5 * drift, angles[i], join);
        leaf.style.setProperty('--air', String(1 - join));
        leaf.style.width = `${w}px`;
        leaf.style.height = `${h}px`;
        leaf.style.opacity = String(at > .05 ? 1 : arrive);
        leaf.style.transform = `translate3d(${x}px, ${y - h / 2}px, ${z}px) rotateX(${mix(rx, 0, join)}deg) rotateY(${turn}deg) rotateZ(${mix(rz, 0, join)}deg)`;
        const slant = Math.sin((turn * Math.PI) / 180);
        shades[i].style.opacity = String(clamp(Math.abs(slant) * (slant > 0 ? .3 : .12) * mix(.4, 1, join)));
      });
      const away = smooth(clamp(at / .34));
      intro.style.opacity = String((1 - away) * arrive);
      intro.style.transform = `scale(${1 - away * .12})`;
      intro.style.visibility = away === 1 ? 'hidden' : 'visible';
      bar.style.opacity = String(smooth(clamp((at - .62) / .3)));
      bar.style.visibility = at < .62 ? 'hidden' : 'visible';
      stage.style.setProperty('--progress', String(at / LAST));
      stage.style.setProperty('--ground', String(smooth(clamp((at - .5) / .45))));
      const nearest = clamp(Math.round(at), 0, LAST);
      if (nearest !== shown) {
        shown = nearest;
        setCurrent(nearest);
      }
    };

    const target = () => {
      const box = section.getBoundingClientRect();
      const raw = clamp(-box.top / (box.height - stage.clientHeight)) * LAST;
      if (stage.clientWidth <= 900) return raw;
      // Her sayfada kısa bir duruş: okumaya vakit kalır.
      const index = Math.min(LAST - 1, Math.floor(raw));
      return index + smooth(clamp((raw - index - .16) / .68));
    };
    const tick = (now: number) => {
      const to = target();
      // Tarayıcı takılırsa kare zamanı geriye düşebilir; süre hiçbir zaman eksi olmaz.
      const dt = clamp((now - before) / 1000, 0, .05);
      before = now;
      if (position < 0) position = to;
      position += (to - position) * (1 - Math.exp(-dt * 8));
      if (Math.abs(to - position) < .0004) position = to;
      entered = Math.min(1, entered + dt / 1.7);
      pointer.x += (pointer.toX - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.toY - pointer.y) * (1 - Math.exp(-dt * 4));
      const calm = position >= 1 || Math.abs(pointer.toX - pointer.x) + Math.abs(pointer.toY - pointer.y) < .002;
      draw(position);
      frame = position === to && entered === 1 && calm ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame) return;
      before = performance.now();
      frame = requestAnimationFrame(tick);
    };
    section.dataset.live = 'true';
    wake();
    addEventListener('scroll', wake, { passive: true });
    // Fareyle yapraklar derinliklerine göre hafifçe kayar (yalnızca açılışta).
    const point = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || position >= 1) return;
      pointer.toX = event.clientX / innerWidth * 2 - 1;
      pointer.toY = event.clientY / innerHeight * 2 - 1;
      wake();
    };
    stage.addEventListener('pointermove', point);
    const resize = new ResizeObserver(() => { draw(position < 0 ? target() : position); wake(); });
    resize.observe(stage);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', wake);
      stage.removeEventListener('pointermove', point);
      resize.disconnect();
    };
  }, []);

  const go = (page: number) => {
    const section = root.current;
    const stage = section?.querySelector<HTMLElement>('[data-stage]');
    if (!section || !stage) return;
    const top = section.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (section.offsetHeight - stage.clientHeight) * (page / LAST), behavior: 'smooth' });
  };
  const pageOf = (leaf: number) => catalogPages.findIndex(({ leaves }) => leaves.includes(leaf));

  return (
    <section ref={root} className={s.catalog} style={{ '--pages': LAST } as React.CSSProperties} aria-label={en ? 'Digital catalog' : 'Dijital katalog'}>
      <div className={s.stage} data-stage data-page={current}>
        <i className={s.ground} aria-hidden="true" />
        <div className={s.world}>
          {LEAVES.map((leaf) => (
            <button key={leaf} type="button" data-leaf className={s.leaf} tabIndex={-1} onClick={() => setReading(pageOf(leaf))}
              aria-label={`${t.pageAria} ${pageOf(leaf) + 1}, ${catalogPages[pageOf(leaf)].name[lang]}, ${en ? 'open to read' : 'okumak için aç'}`}>
              <Image src={leafSrc(leaf)} alt="" fill quality={88} loading={leaf < 5 ? 'eager' : 'lazy'} sizes="(max-width: 900px) 140vw, max(42vw, 86vh)" />
              <i data-shade className={s.shade} />
              <i className={s.back} />
            </button>
          ))}
        </div>
        <div className={`ph-hero-g2 ${s.intro}`} data-intro>
          <h1 className="ph-hero-title">{t.title} <em>{t.titleEm}</em></h1>
          <p>{t.text}</p>
          <div>
            <button type="button" className="ph-btn ph-btn-gold" onClick={() => go(1)}>{en ? 'View the catalog' : 'Kataloğu inceleyin'} <ArrowDown size={18} aria-hidden="true" /></button>
            <a className={s.download} href={CATALOG_PDF} download>{t.cta} <Download size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={s.bar} data-bar>
          <p key={current}><span>{catalogPages[current].name[lang]}</span></p>
          <b className={s.count}>{String(current + 1).padStart(2, '0')}<small> / {LAST + 1}</small></b>
          <nav aria-label={en ? 'Catalog pages' : 'Katalog sayfaları'}>
            {catalogPages.map(({ name }, i) => (
              <button key={name.tr} type="button" aria-label={name[lang]} aria-current={i === current || undefined} onClick={() => go(i)}><span>{name[lang]}</span></button>
            ))}
          </nav>
          <div className={s.actions}>
            <button type="button" onClick={() => setReading(current)}>{en ? 'Read' : 'Oku'} <Maximize2 size={16} aria-hidden="true" /></button>
            <a href={CATALOG_PDF} download aria-label={t.cta}><Download size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      {reading !== null && <Reader lang={lang} page={reading} onPage={setReading} onClose={() => { setReading(null); }} />}
    </section>
  );
}

function Reader({ lang, page, onPage, onClose }: { lang: Lang; page: number; onPage: (page: number) => void; onClose: () => void }) {
  const t = translations[lang].catalog;
  const en = lang === 'en';
  const dialog = useRef<HTMLDialogElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const { leaves, name } = catalogPages[page];

  useEffect(() => {
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => { element?.close(); document.body.style.overflow = overflow; };
  }, []);
  const move = useCallback((step: number) => {
    onPage((page + step + LAST + 1) % (LAST + 1));
    view.current?.scrollTo({ top: 0, left: 0 });
  }, [onPage, page]);
  // Tıklanan nokta, yakınlaştıktan sonra da ekranda kalır.
  const toggle = (event: React.MouseEvent) => {
    const box = view.current;
    if (!box) return;
    const sheet = box.firstElementChild!.getBoundingClientRect();
    const fx = event.detail ? (event.clientX - sheet.left) / sheet.width : .5;
    const fy = event.detail ? (event.clientY - sheet.top) / sheet.height : .5;
    setZoom(!zoom);
    requestAnimationFrame(() => {
      const next = box.firstElementChild!.getBoundingClientRect();
      box.scrollTo({ left: next.width * fx - box.clientWidth / 2, top: next.height * fy - box.clientHeight / 2 });
    });
  };

  return (
    <dialog ref={dialog} className={s.reader} aria-label={name[lang]} onClose={onClose}
      onKeyDown={(event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); }}>
      <div ref={view} className={s.view} data-zoom={zoom || undefined}>
        <button type="button" className={s.sheet} data-single={leaves.length === 1 || undefined} onClick={toggle} aria-label={zoom ? (en ? 'Zoom out' : 'Uzaklaştır') : (en ? 'Zoom in' : 'Yakınlaştır')}>
          {leaves.map((leaf) => <Image key={leaf} src={leafSrc(leaf)} alt="" width={2643} height={1869} quality={88} sizes="(max-width: 900px) 220vw, 100vw" />)}
        </button>
      </div>
      <div className={s.tools}>
        <button type="button" onClick={() => move(-1)} aria-label={t.prevAria}><ChevronLeft aria-hidden="true" /></button>
        <p aria-live="polite"><b>{page + 1} / {LAST + 1}</b> {name[lang]}</p>
        <button type="button" onClick={() => move(1)} aria-label={t.nextAria}><ChevronRight aria-hidden="true" /></button>
      </div>
      <button type="button" className={s.zoom} onClick={toggle} aria-hidden="true" tabIndex={-1}>{zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}</button>
      <button type="button" className={s.close} onClick={onClose} aria-label={t.closeAria}><X aria-hidden="true" /></button>
    </dialog>
  );
}
