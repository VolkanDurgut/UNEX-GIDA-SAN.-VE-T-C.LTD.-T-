'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import geography from '@/lib/globe-land.json';
import styles from './export-story.module.css';

const rad = Math.PI / 180;

// Natural Earth 1:110m land intersections by latitude. Sample at equal arc lengths.
function landPoints() {
  const points: number[] = [];
  for (const [latitude, ...bounds] of geography.rows) {
    const radius = Math.cos(latitude * rad);
    const step = 1 / radius;
    for (let i = 0; i < bounds.length; i += 2) {
      for (let lon = Math.ceil(bounds[i] / step) * step; lon < bounds[i + 1]; lon += step) {
        points.push(radius * Math.sin(lon * rad), Math.sin(latitude * rad), radius * Math.cos(lon * rad));
      }
    }
  }
  return new Float32Array(points);
}

function globeRenderer(ctx: CanvasRenderingContext2D) {
  const land = landPoints();
  const gold = ctx.createLinearGradient(-200, -275, 160, 260);
  gold.addColorStop(0, '#fff1c2');
  gold.addColorStop(.45, '#efbe71');
  gold.addColorStop(1, '#885126');
  return (longitude: number, latitude: number) => {
    const a = Math.cos(longitude * rad), b = Math.sin(longitude * rad);
    const c = Math.cos(latitude * rad), d = Math.sin(latitude * rad);
    ctx.clearRect(-300, -300, 600, 600);
    ctx.beginPath();
    for (let i = 0; i < land.length; i += 3) {
      const x = land[i], y = land[i + 1], z = land[i + 2];
      const depth = b * x + a * z;
      const visible = c * depth + d * y;
      if (visible < .025) continue;
      const px = 298 * (a * x - b * z), py = 298 * (d * depth - c * y);
      const size = 1.9 * Math.sqrt(visible);
      ctx.moveTo(px + size, py);
      ctx.arc(px, py, size, 0, 2 * Math.PI);
    }
    ctx.fillStyle = gold;
    ctx.fill();

    // Camera travel is bounded so Türkiye remains on the facing hemisphere.
    function project(lon: number, lat: number) {
      const delta = (lon - longitude) * rad, r = Math.cos(lat * rad);
      return [298 * r * Math.sin(delta), 298 * (d * r * Math.cos(delta) - c * Math.sin(lat * rad))] as const;
    }
    ctx.save();
    ctx.shadowColor = '#ff8731';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#ff8e32';
    for (const ring of geography.turkey) {
      ctx.beginPath();
      for (const [lon, lat] of ring) ctx.lineTo(...project(lon, lat));
      ctx.closePath();
      ctx.fill();
    }
    const [x, y] = project(35, 39);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8d9';
    ctx.fill();
    ctx.restore();
  };
}

function Globe({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 850px), (pointer: coarse)');
    const draw = globeRenderer(ctx);
    let visible = false, frame = 0, last = 0, time = 0;
    let dx = 0, dy = 0, aimX = 0, aimY = 0;
    function render() {
      const angle = reduced.matches ? 0 : (mobile.matches ? 8 : 23) * Math.sin(time / 16500);
      draw(42 + angle + dx, 24 + dy);
    }
    function tick(now: number) {
      if (now - last >= (mobile.matches ? 65 : 40)) {
        time += Math.min(now - last, 100);
        last = now;
        dx += (aimX - dx) * .12;
        dy += (aimY - dy) * .12;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (mobile.matches || reduced.matches) dx = dy = aimX = aimY = 0;
      render();
      last = performance.now();
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    function point(e: PointerEvent) {
      if (mobile.matches || reduced.matches) return;
      const box = canvas!.getBoundingClientRect();
      aimX = ((e.clientX - box.left) / box.width - .5) * 16;
      aimY = (.5 - (e.clientY - box.top) / box.height) * 10;
    }
    function center() { aimX = aimY = 0; }
    const resize = new ResizeObserver(() => {
      const size = Math.min(1200, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)));
      if (!size || size === canvas.width) return;
      canvas.width = canvas.height = size;
      ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
      render();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener('change', sync);
    mobile.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    canvas.addEventListener('pointermove', point);
    canvas.addEventListener('pointerleave', center);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      mobile.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('pointermove', point);
      canvas.removeEventListener('pointerleave', center);
    };
  }, []);
  return <div className={styles.earth}><canvas width={600} height={600} ref={ref} role="img" aria-label={label} /></div>;
}

export function ExportStory({ lang, href }: { lang: Lang; href: string }) {
  const en = lang === 'en';
  return (
    <section className={styles.world} id="export" aria-labelledby="world-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <span>{premiumContent[lang].export.eyebrow}</span>
          <h2 id="world-title">{en ? 'From Wheat' : 'Buğdaydan'}<strong>{en ? 'to the World.' : 'Dünyaya.'}</strong></h2>
          <p>{en
            ? 'From our mill in Türkiye, we supply flour to partners around the world, bringing the strength of our production to international markets.'
            : 'Türkiye’deki üretim gücümüzü uluslararası pazarlara taşıyor, farklı coğrafyalardaki iş ortaklarımıza güvenilir un tedariki sağlıyoruz.'}</p>
          <Link href={href}>{en ? 'Explore our exports' : 'İhracatımızı keşfedin'}<ArrowUpRight size={21} aria-hidden /></Link>
        </div>
        <Globe label={en ? 'Globe highlighting Türkiye' : 'Türkiye’nin vurgulandığı dünya küresi'} />
      </div>
    </section>
  );
}
