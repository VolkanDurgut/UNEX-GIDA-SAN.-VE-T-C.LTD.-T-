'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { stations, type Shot } from '@/lib/factory-tour';
import type { Lang } from '@/lib/translations';
import s from './factory-tour.module.css';

/*
 * Fabrika turu: salonlar bir plan üzerinde çelik borularla bağlıdır. Kaydırdıkça altın ışık borunun içinde ilerler,
 * kamera onu izleyip salonlara girer ve çıkar. Birim, ekranı kaplayan bir salonun genişliğidir (R).
 * Kareler yalnızca kaydırırken çizilir; videolar yalnızca ekrandayken oynar.
 */
const HALL = 9 / 16;
/** Kaydırma uzunlukları (ekran yüksekliği): salonda ve ayrıntıda duruş, aradaki yol. */
const HOLD = 0.42, PEEK = 0.22, TRAVEL = 0.52;
/** Borunun kalınlığı (R). */
const PIPE = 0.03;

type Stop = { x: number; y: number; w: number; h: number; /** Borunun geçtiği nokta. */ pipe: [number, number]; main?: number; focus?: { x: number; y: number; w: number; h: number }; from: number; to: number };

const stops: Stop[] = [];
let length = 0;
stations.forEach(({ at: [x, y], detail }, i) => {
  if (i) length += TRAVEL;
  stops.push({ x, y, w: 1, h: HALL, pipe: [x, y], main: i, from: length, to: (length += HOLD) });
  if (!detail) return;
  length += TRAVEL;
  const boxes = detail.shots.map((shot) => ({ x: detail.at[0] + shot.x, y: detail.at[1] + shot.y, w: shot.w, h: shot.w / shot.ratio }));
  const left = Math.min(...boxes.map((b) => b.x - b.w / 2)), right = Math.max(...boxes.map((b) => b.x + b.w / 2));
  const top = Math.min(...boxes.map((b) => b.y - b.h / 2)), bottom = Math.max(...boxes.map((b) => b.y + b.h / 2));
  stops.push({ x: (left + right) / 2, y: (top + bottom) / 2, w: right - left, h: bottom - top, pipe: detail.at, focus: boxes[0], from: length, to: (length += PEEK) });
});
const LENGTH = length;
const mainStops = stops.filter((stop) => stop.main !== undefined);

/** Labirentin yan boruları: yalnızca dekor, ürün akışı göstermez. */
const branches: [number, number][][] = [
  [[-0.9, 0.6], [0.85, 0.6], [0.85, 1.7], [-0.6, 1.7], [-0.6, 2.9], [0.9, 2.9], [0.9, 3.9], [-0.7, 3.9], [-0.7, 5.05], [0.75, 5.05]],
  [[2.5, -0.6], [2.5, 0.56], [2.35, 0.56], [2.35, 1.75], [3.6, 1.75], [3.6, 2.8], [0.95, 2.8]],
  [[3.7, 2.8], [3.7, 3.95], [2.2, 3.95], [2.2, 5.1], [3.6, 5.1], [3.6, 6.2], [2.1, 6.2], [2.1, 7.25], [0.6, 7.25], [0.6, 8.5], [2.1, 8.5]],
  [[-0.6, 6.15], [0.85, 6.15], [0.85, 6.72], [-0.5, 6.72], [-0.5, 7.9], [0.55, 7.9]],
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function Media({ shot, lang, ready, sizes, priority }: { shot: Shot & { src?: string }; lang: Lang; ready: boolean; sizes: string; priority?: boolean }) {
  if (!ready) return null;
  const file = `/media/fabrika-turu/${shot.file}`;
  if (shot.video) return <video src={`${file}.mp4`} poster={`${file}-ilk.webp`} muted loop playsInline preload="metadata" aria-label={shot.alt[lang]} />;
  return (
    <Image src={shot.src ?? `${file}.webp`} alt={shot.alt[lang]} fill priority={priority} unoptimized={priority} loading={priority ? undefined : 'eager'} quality={88} sizes={sizes} />
  );
}

export function FactoryTour({ lang, tabs }: { lang: Lang; tabs: ReactNode }) {
  const en = lang === 'en';
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  // Görseller sırası yaklaştıkça yüklenir.
  const [ready, setReady] = useState(1);

  useEffect(() => {
    const section = root.current!;
    const stage = section.querySelector<HTMLElement>('[data-stage]')!;
    const canvas = stage.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    // Azaltılmış harekette salonlar alt alta, durağan bölümler olarak görünür.
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const all = requestAnimationFrame(() => setReady(stations.length));
      return () => cancelAnimationFrame(all);
    }
    const cards = [...stage.querySelectorAll<HTMLElement>('[data-card]')].map((element) => {
      const [x, y, w, h] = element.dataset.card!.split(' ').map(Number);
      return { element, x, y, w, h, main: 'main' in element.dataset, shade: element.querySelector<HTMLElement>('[data-shade]'), base: 1, shown: false };
    });
    const panels = [...stage.querySelectorAll<HTMLElement>('[data-panel]')];
    const bar = stage.querySelector<HTMLElement>('[data-progress]')!;
    let width = 0, height = 0, R = 1, dpr = 1, frame = 0, place = -1, top = 0, run = 1;
    let zooms: number[] = [];

    const measure = () => {
      ({ width, height } = stage.getBoundingClientRect());
      top = section.getBoundingClientRect().top + scrollY;
      run = section.offsetHeight - height;
      R = Math.max(width, height / HALL);
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const narrow = width < height * 0.9;
      zooms = stops.map((stop) => {
        if (stop.main !== undefined) return 1;
        const box = narrow ? stop.focus! : stop;
        return Math.min(width * 0.9 / (box.w * R), height * 0.66 / (box.h * R));
      });
      for (const card of cards) {
        // Yakından bakıldığında da net kalsın diye kart, en büyük göründüğü boyda çizilir.
        const stop = stops.findIndex((item) => Math.abs(item.x - card.x) < 0.8 && Math.abs(item.y - card.y) < 0.4);
        card.base = card.main ? 1.06 : Math.max(0.4, zooms[stop]);
        card.element.style.width = `${card.w * R * card.base}px`;
        card.element.style.height = `${card.h * R * card.base}px`;
      }
    };

    /** Kameranın yeri: duruşta yavaşça yaklaşır, yolda geri çekilip boruyu izler. */
    const cameraAt = (t: number) => {
      const narrow = width < height * 0.9;
      const spot = (i: number, end: boolean) => {
        const stop = stops[i], box = narrow && stop.focus ? stop.focus : stop;
        // Telefonda salon ekrandan geniştir; duruş boyunca kamera salonu soldan sağa gezer.
        const pan = stop.main && narrow ? (1 - width / R) / 2 * 0.72 * (end ? 1 : -1) : 0;
        return { x: box.x + pan, y: box.y, z: zooms[i] * (end ? 1.06 : 1) };
      };
      const i = Math.max(0, stops.findLastIndex((stop) => t >= stop.from));
      const stop = stops[i], next = stops[i + 1];
      if (t <= stop.to || !next) {
        const u = smooth(clamp((t - stop.from) / (stop.to - stop.from))), a = spot(i, false), b = spot(i, true);
        return { x: mix(a.x, b.x, u), y: a.y, z: mix(a.z, b.z, u), head: i };
      }
      const raw = (t - stop.to) / (next.from - stop.to), u = smooth(raw), a = spot(i, true), b = spot(i + 1, false);
      return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: Math.exp(mix(Math.log(a.z), Math.log(b.z), u)) * (1 - 0.46 * Math.sin(Math.PI * raw) ** 1.5), head: i + u };
    };

    const drawPlan = (cx: number, cy: number, z: number, head: number) => {
      const k = z * R * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(k, 0, 0, k, canvas.width / 2 - cx * k, canvas.height / 2 - cy * k);
      const left = cx - canvas.width / k / 2, right = cx + canvas.width / k / 2, top = cy - canvas.height / k / 2, bottom = cy + canvas.height / k / 2;
      // Plan ızgarası
      ctx.beginPath();
      for (let x = Math.ceil(left / 0.14) * 0.14; x < right; x += 0.14) { ctx.moveTo(x, top); ctx.lineTo(x, bottom); }
      for (let y = Math.ceil(top / 0.14) * 0.14; y < bottom; y += 0.14) { ctx.moveTo(left, y); ctx.lineTo(right, y); }
      ctx.lineWidth = 1 / k * dpr;
      ctx.strokeStyle = '#10294c0f';
      ctx.stroke();
      ctx.lineCap = 'round';

      const trace = (points: [number, number][], shift = 0) => {
        ctx.beginPath();
        points.forEach(([x, y], i) => {
          const px = x + shift, py = y - shift;
          if (!i) ctx.moveTo(px, py);
          else if (i === points.length - 1) ctx.lineTo(px, py);
          else ctx.arcTo(px, py, points[i + 1][0] + shift, points[i + 1][1] - shift, 0.09);
        });
      };
      const tube = (points: [number, number][], size: number, tones: string[], shift = 0) => {
        trace(points, shift);
        tones.forEach((tone, i) => { ctx.lineWidth = size * [1.16, 1, 0.62, 0.2][i]; ctx.strokeStyle = tone; ctx.stroke(); });
      };
      for (const branch of branches) tube(branch, PIPE * 0.72, ['#d5dde6', '#e6ebf0', '#f0f3f6', '#fafbfc']);
      const route = stops.map(({ pipe }) => pipe);
      tube(route, PIPE * 0.62, ['#b9c5d2', '#ced7e0', '#e0e6ec', '#f4f6f8'], 0.048);
      tube(route, PIPE * 0.62, ['#b9c5d2', '#ced7e0', '#e0e6ec', '#f4f6f8'], -0.048);
      tube(route, PIPE, ['#8496ab', '#aebbc9', '#d5dde5', '#ffffff']);
      // Boru bilezikleri
      ctx.lineCap = 'butt';
      ctx.beginPath();
      for (let i = 0; i < route.length - 1; i++) {
        const [ax, ay] = route[i], [bx, by] = route[i + 1], size = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / size, dy = (by - ay) / size;
        for (let d = 0.12; d < size; d += 0.17) {
          const x = ax + dx * d, y = ay + dy * d;
          if (x < left - 0.1 || x > right + 0.1 || y < top - 0.1 || y > bottom + 0.1) continue;
          ctx.moveTo(x - dy * PIPE * 0.68, y + dx * PIPE * 0.68);
          ctx.lineTo(x + dy * PIPE * 0.68, y - dx * PIPE * 0.68);
        }
      }
      ctx.lineWidth = PIPE * 0.3;
      ctx.strokeStyle = '#7c8ea4';
      ctx.stroke();
      ctx.lineWidth = PIPE * 0.09;
      ctx.strokeStyle = '#f3f6f9';
      ctx.stroke();
      // Altın akış
      const whole = Math.floor(head), rest = head - whole, a = route[whole], b = route[Math.min(whole + 1, route.length - 1)];
      const tip: [number, number] = [mix(a[0], b[0], rest), mix(a[1], b[1], rest)];
      ctx.lineCap = 'round';
      ctx.beginPath();
      [...route.slice(0, whole + 1), tip].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      for (const [size, tone] of [[2.1, '#ffb54a38'], [0.7, '#e8971a'], [0.28, '#ffdf9c']] as const) { ctx.lineWidth = PIPE * size; ctx.strokeStyle = tone; ctx.stroke(); }
      const glow = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], PIPE * 4.4);
      glow.addColorStop(0, '#fffaf0'); glow.addColorStop(0.12, '#ffc45ff2'); glow.addColorStop(0.36, '#ffac2e73'); glow.addColorStop(1, '#ffac2e00');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tip[0], tip[1], PIPE * 4.4, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = (t: number) => {
      const { x: cx, y: cy, z, head } = cameraAt(t);
      // Salonun içindeyken fotoğraf bütün ekranı kaplar; plan o sırada çizilmez.
      const inside = mainStops.some((stop) => t >= stop.from && t <= stop.to);
      for (const card of cards) {
        const w = card.w * R * z, h = card.h * R * z;
        const x = (card.x - cx) * R * z + width / 2 - w / 2, y = (card.y - cy) * R * z + height / 2 - h / 2;
        const shown = x < width + 40 && x + w > -40 && y < height + 60 && y + h > -40;
        if (shown !== card.shown) {
          card.shown = shown;
          card.element.style.visibility = shown ? 'visible' : 'hidden';
        }
        const video = card.element.querySelector('video');
        if (video && shown === video.paused) { if (shown) video.play().catch(() => {}); else video.pause(); }
        if (!shown) continue;
        card.element.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(z / card.base).toFixed(5)})`;
        if (card.shade) card.shade.style.opacity = (clamp((z - 0.72) / 0.24) * clamp(1.5 - Math.hypot(card.x - cx, card.y - cy) * 3)).toFixed(3);
      }
      if (!inside) drawPlan(cx, cy, z, head);
      mainStops.forEach((stop, i) => {
        const away = t < stop.from ? (stop.from - t) / 0.09 : t > stop.to ? (t - stop.to) / 0.09 : 0;
        const shown = clamp(1 - away);
        panels[i].style.opacity = String(shown);
        panels[i].style.visibility = shown ? 'visible' : 'hidden';
        panels[i].style.transform = `translateY(${(t < stop.from ? 1 : -1) * (1 - shown) * 36}px)`;
      });
      const station = mainStops.findLastIndex((stop) => t >= stop.from - TRAVEL / 2);
      const passed = mainStops.findLastIndex((stop) => t >= stop.from), from = mainStops[passed], next = mainStops[passed + 1];
      bar.style.scale = `1 ${(passed + (next ? clamp((t - from.from) / (next.from - from.from)) : 0)) / (mainStops.length - 1)}`;
      stage.toggleAttribute('data-inside', inside);
      setCurrent(Math.max(0, station));
      setReady((value) => Math.max(value, Math.min(stations.length, station + 2)));
    };

    const target = () => clamp((scrollY - top) / run) * LENGTH;
    const tick = () => {
      const goal = target();
      place = place < 0 || Math.abs(goal - place) < 0.0008 || Math.abs(goal - place) > 3 ? goal : place + (goal - place) * 0.14;
      draw(place);
      frame = place === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { frame ||= requestAnimationFrame(tick); };
    const resize = () => { measure(); place = -1; wake(); };
    measure();
    wake();
    // Bölüm ekrandan çıkınca videolar durur.
    const presence = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stage.querySelectorAll('video').forEach((video) => video.pause()); else wake();
    });
    presence.observe(section);
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      presence.disconnect();
      removeEventListener('scroll', wake);
      removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={root} className={`${s.tour} ph-hero-g2 inner-hero`} style={{ '--length': LENGTH } as React.CSSProperties} aria-label={en ? 'Factory tour' : 'Fabrika turu'}>
      {mainStops.map((stop, i) => <span key={stations[i].id} id={stations[i].id} className={s.anchor} style={{ '--at': i ? stop.from + 0.1 : 0 } as React.CSSProperties} />)}
      <div className={s.stage} data-stage>
        <canvas className={s.plan} aria-hidden="true" />
        {stations.map(({ id, label, title, accent, text, main, at, detail }, i) => (
          <div key={id} className={s.station}>
            <div className={`${s.card} ${s.hall}`} data-main data-card={`${at[0]} ${at[1]} 1 ${HALL}`}>
              <Media shot={main} lang={lang} ready={i <= ready} priority={i === 0} sizes="max(106vw, 189vh)" />
              <i className={s.shade} data-shade />
              {i > 0 && <span className={s.tag} aria-hidden="true"><b>{String(i).padStart(2, '0')}</b> {label[lang]}</span>}
            </div>
            {detail?.shots.map((shot) => (
              <div key={shot.file} className={s.card} data-card={`${detail.at[0] + shot.x} ${detail.at[1] + shot.y} ${shot.w} ${shot.w / shot.ratio}`}>
                <Media shot={shot} lang={lang} ready={i <= ready} sizes="(max-width: 760px) 90vw, 60vw" />
              </div>
            ))}
            <div data-panel className={s.panel} onFocus={() => { if (current !== i) document.getElementById(id)?.scrollIntoView(); }}>
              <p className={i ? s.label : 'ph-eyebrow'}>{label[lang]}</p>
              {i ? <h2>{title[lang]} <em>{accent[lang]}</em></h2> : <h1 className="ph-hero-title">{title[lang]} <em>{accent[lang]}</em></h1>}
              {text && <p className={s.text}>{text[lang]}</p>}
              {i === 0 && <div className="ph-actions"><a className="ph-btn" href="#grain">{en ? 'Start the tour' : 'Tura başlayın'} <ArrowDown aria-hidden /></a></div>}
              {id === 'lab' && <Link className={s.link} href={en ? '/en/production' : '/uretim'}>{en ? 'Our quality policy' : 'Kalite politikamız'} <ArrowUpRight size={18} aria-hidden /></Link>}
              {id === 'packing' && <Link className={s.link} href={en ? '/en/products' : '/urunlerimiz'}>{en ? 'Products' : 'Ürünlerimiz'} <ArrowUpRight size={18} aria-hidden /></Link>}
            </div>
          </div>
        ))}
        <div className={s.tabs}>{tabs}</div>
        <nav className={s.rail} aria-label={en ? 'Tour stops' : 'Tur durakları'}>
          <i data-progress />
          {stations.map(({ id, label }, i) => (
            <a key={id} href={`#${id}`} aria-current={current === i ? 'step' : undefined} style={{ top: `${(i / (stations.length - 1)) * 100}%` }}>
              <span>{i ? label[lang] : (en ? 'Entrance' : 'Giriş')}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
