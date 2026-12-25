'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Lang } from '@/lib/translations';
import s from './grain-to-world.module.css';

const scenes = [
  { id: 'tahil', image: '/premium/gv-02-bugday-taneleri.webp', width: 900, height: 450, grain: 3.4 },
  { id: 'degirmen', image: '/premium/gv-03-un-tepesi.webp', width: 1000, height: 500, grain: 1.7 },
  { id: 'dunya', image: '/media/earth-still.webp', width: 1000, height: 1000, grain: 2 },
];

// Kaynak: UNEX kataloğu ve kullanıcının onayladığı rakamlar (25.12.2026).
const copy = {
  tr: {
    label: 'Taneden dünyaya',
    stops: [
      { title: 'Tahıl', accent: 'ticareti', text: 'Uluslararası buğday unu ve emtia piyasalarında otuz yılı aşkın deneyim.', alt: 'Buğday taneleri' },
      { title: 'Kendi', accent: 'değirmeni', text: 'Tekirdağ’da tam otomatik hatlar, günlük 700 ton üretim kapasitesi.', alt: 'Buğday unu' },
      { title: '50’den fazla', accent: 'ülke', text: 'Üreticilere, fırınlara ve markalara ulaşan Unex unu.', alt: 'Türkiye’nin vurgulandığı dünya küresi' },
    ],
  },
  en: {
    label: 'From grain to the world',
    stops: [
      { title: 'Grain', accent: 'trading', text: 'More than thirty years of experience in international wheat flour and commodity markets.', alt: 'Wheat grains' },
      { title: 'Its own', accent: 'mill', text: 'Fully automated lines in Tekirdağ with a daily production capacity of 700 tons.', alt: 'Wheat flour' },
      { title: 'More than 50', accent: 'countries', text: 'Unex flour reaching producers, bakeries and brands.', alt: 'Globe highlighting Türkiye' },
    ],
  },
};

type Dot = { x: number; y: number; color: number[] };

const last = scenes.length - 1;
const SHADES = 7;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Görselin dolu noktalarından, soldan sağa sıralı renkli tanecikler çıkarır (0–1 arası konum). */
function sample(image: HTMLImageElement, count: number, round: boolean, random: () => number): Dot[] {
  const width = 240;
  const height = Math.round((width * image.naturalHeight) / image.naturalWidth);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return [];
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const dots: Dot[] = [];
  for (let tries = 0; dots.length < count && tries < count * 40; tries += 1) {
    const x = Math.floor(random() * width);
    const y = Math.floor(random() * height);
    const at = (y * width + x) * 4;
    if (data[at + 3] < 200 || (round && Math.hypot(x / width - .5, y / height - .5) > .46)) continue;
    // Kürenin koyu noktaları açık zeminde siyah durmasın diye maviye yaklaştırılır.
    const tint = round ? .4 : 0;
    dots.push({ x: x / width, y: y / height, color: [74, 122, 190].map((blue, i) => Math.round(data[at + i] * (1 - tint) + blue * tint)) });
  }
  return dots.sort((a, b) => a.x - b.x);
}

/** Kaydırdıkça buğday taneleri una, un dünya küresine dönüşür; yukarı çıkınca geri döner. */
export function GrainToWorld({ lang }: { lang: Lang }) {
  const { label, stops } = copy[lang];
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const section = root.current;
    const stage = section?.querySelector<HTMLElement>('[data-stage]');
    const canvas = section?.querySelector('canvas');
    const context = canvas?.getContext('2d');
    // Azaltılmış harekette üç durak alt alta, durağan görünür.
    if (!section || !stage || !canvas || !context || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const visuals = [...stage.querySelectorAll<HTMLElement>('[data-visual]')];
    const panels = [...stage.querySelectorAll<HTMLElement>('[data-panel]')];
    const images = visuals.map((visual) => visual.querySelector('img') as HTMLImageElement);
    const cream = stage.querySelector<HTMLElement>('[data-cream]');
    let seed = 7;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const count = innerWidth > 760 ? 6500 : 2800;
    const jitter = Array.from({ length: count }, () => [random(), random() - .5, random() - .5]);
    let clouds: Dot[][] = [];
    let shades: string[][][] = [];
    let boxes: { x: number; y: number; w: number; h: number }[] = [];
    let frame = 0;
    let stopped = false;

    const measure = () => {
      const area = stage.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(area.width * ratio);
      canvas.height = Math.round(area.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      boxes = visuals.map((visual, i) => {
        const box = visual.getBoundingClientRect();
        const scale = Math.min(box.width / scenes[i].width, box.height / scenes[i].height);
        const w = scenes[i].width * scale;
        const h = scenes[i].height * scale;
        return { x: box.left - area.left + (box.width - w) / 2, y: box.top - area.top + (box.height - h) / 2, w, h };
      });
    };

    const draw = () => {
      frame = 0;
      const { height, width } = stage.getBoundingClientRect();
      const step = (section.offsetHeight - height) / last;
      const p = clamp(-section.getBoundingClientRect().top / step, 0, last);
      const from = Math.min(last - 1, Math.floor(p));
      const t = clamp((p - from - .2) / .6);
      const ready = clouds.length > 0;
      visuals.forEach((visual, i) => {
        const distance = i === from ? t : i === from + 1 ? 1 - t : 1;
        visual.style.opacity = String(1 - smooth(clamp((distance - (ready ? .04 : .3)) / (ready ? .2 : .4))));
      });
      panels.forEach((panel, i) => {
        const distance = p - i;
        const shown = clamp(1 - (Math.abs(distance) - .2) / .16);
        panel.style.opacity = String(shown);
        panel.style.visibility = shown > 0 ? 'visible' : 'hidden';
        panel.style.transform = `translateY(${-distance * 70}px)`;
      });
      if (cream) cream.style.opacity = String(1 - Math.abs(p - 1));
      setCurrent(Math.round(p));

      context.clearRect(0, 0, width, height);
      if (!ready || t <= 0 || t >= 1) return;
      const [a, b] = [boxes[from], boxes[from + 1]];
      const size = scenes[from].grain + (scenes[from + 1].grain - scenes[from].grain) * t;
      const spread = Math.min(width, 900) * .22;
      const alpha = clamp(t / .1) * clamp((1 - t) / .1);
      const total = Math.min(clouds[from].length, clouds[from + 1].length);
      for (let i = 0; i < total; i += 1) {
        const [delay, dx, dy] = jitter[i];
        const k = smooth(clamp(t * 1.45 - delay * .45));
        const one = clouds[from][i];
        const two = clouds[from + 1][i];
        const lift = Math.sin(k * Math.PI);
        const x = (a.x + one.x * a.w) * (1 - k) + (b.x + two.x * b.w) * k + dx * lift * spread * 1.6;
        const y = (a.y + one.y * a.h) * (1 - k) + (b.y + two.y * b.h) * k + (dy - .22) * lift * spread;
        const radius = size * (.55 + delay * .6);
        const stretch = from === 0 ? 1 - k : 0; // Buğday taneciği ince uzundur, un toz gibidir.
        context.globalAlpha = alpha * (1 - lift * .25);
        context.fillStyle = shades[from][i][Math.round(k * (SHADES - 1))];
        context.beginPath();
        context.ellipse(x, y, radius * (1 + stretch * .8), radius * (1 - stretch * .3), dx * 6 + lift * dy * 4, 0, 6.2832);
        context.fill();
      }
      context.globalAlpha = 1;
    };
    const request = () => { frame ||= requestAnimationFrame(draw); };
    const resize = () => { measure(); request(); };

    measure();
    draw();
    // Tanecikler bölüm yaklaşınca hazırlanır; o ana kadar görseller yumuşakça geçer.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      Promise.all(images.map((image) => { image.loading = 'eager'; return image.decode(); })).then(() => {
        if (stopped) return;
        clouds = images.map((image, i) => sample(image, count, i === last, random));
        // Her geçiş için renkler önceden karıştırılır.
        shades = clouds.slice(1).map((next, i) => next.map((dot, k) => Array.from({ length: SHADES }, (_, n) => {
          const mix = n / (SHADES - 1);
          const start = clouds[i][k]?.color ?? dot.color;
          return `rgb(${start.map((value, c) => Math.round(value * (1 - mix) + dot.color[c] * mix)).join()})`;
        })));
        measure();
        request();
      }).catch(() => {});
    }, { rootMargin: '60%' });
    near.observe(section);
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', resize);
    return () => {
      stopped = true;
      near.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', request);
      removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={root} id="about-story" className={s.journey} aria-label={label}>
      {scenes.map(({ id }, i) => <span key={id} id={id} className={s.anchor} style={{ '--i': i } as React.CSSProperties} />)}
      <div className={s.stage} data-stage>
        <div className={s.cream} data-cream />
        {scenes.map(({ id, image, width, height }, i) => (
          <div key={id} className={s.scene}>
            <div className={`${s.visual} ${i === last ? s.globe : ''}`} data-visual>
              <Image src={image} alt={stops[i].alt} width={width} height={height} unoptimized />
            </div>
            <div className={s.panel} data-panel>
              <h2>{stops[i].title} <em>{stops[i].accent}</em></h2>
              <p>{stops[i].text}</p>
            </div>
          </div>
        ))}
        <canvas className={s.canvas} aria-hidden="true" />
        <nav className={s.stops} aria-label={label}>
          {scenes.map(({ id }, i) => (
            <a key={id} href={`#${id}`} aria-label={`${stops[i].title} ${stops[i].accent}`} aria-current={current === i ? 'step' : undefined} />
          ))}
        </nav>
      </div>
    </section>
  );
}
