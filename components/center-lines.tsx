'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const LINE = 900;
const STAGGER = 110;
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Satır maskeleri: her satır kendi hizasında, ortadan iki yana açılan bir şerittir. */
function frames(lines: number, height: number) {
  const total = LINE + STAGGER * (lines - 1);
  const steps = Math.ceil(total / 40);
  // Son satırın şeridi, harflerin alt uzantıları kesilmesin diye biraz uzundur.
  const rows = Array.from({ length: lines }, (_, i) => i);
  const keyframes = Array.from({ length: steps + 1 }, (_, step) => {
    const now = (step / steps) * total;
    return { maskSize: rows.map((i) => `${(ease(Math.min(1, Math.max(0, (now - i * STAGGER) / LINE))) * 118).toFixed(2)}% ${(i === lines - 1 ? height * 1.35 : height + 0.6).toFixed(1)}px`).join(',') };
  });
  return { keyframes, total, positions: rows.map((i) => `50% ${(i * height).toFixed(2)}px`).join(',') };
}

/** Ortalı metin: her başlık ve paragraf ekrana gelince satır satır ortadan iki yana açılır; aynı anda görünenler
 *  sırayla başlar. Metnin yapısı değişmez, bitince maske kalkar. Betik yoksa ya da azaltılmış harekette metin olduğu gibidir. */
export function CenterLines({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blocks = [...root.querySelectorAll<HTMLElement>('h2, h3, p, [data-line]')].filter((block) => block.getBoundingClientRect().top >= innerHeight);
    const running = new Set<Animation>();
    let next = 0;
    blocks.forEach((block) => { block.dataset.open = 'wait'; });

    const open = (block: HTMLElement) => {
      const now = performance.now();
      const at = Math.max(now, next);
      const style = getComputedStyle(block);
      const height = parseFloat(style.lineHeight) || block.clientHeight;
      const top = parseFloat(style.paddingTop) || 0;
      const lines = Math.max(1, Math.round((block.clientHeight - top) / height));
      const { keyframes, total, positions } = frames(lines, height);
      next = at + Math.min(420, 160 + lines * 60);
      block.style.maskImage = Array(lines).fill('linear-gradient(90deg, transparent, #000 9% 91%, transparent)').join(',');
      block.style.maskRepeat = 'no-repeat';
      block.style.maskPosition = positions;
      block.style.maskOrigin = 'content-box';
      block.style.maskClip = 'no-clip';
      const animation = block.animate(keyframes, { duration: total, delay: at - now, fill: 'backwards' });
      running.add(animation);
      block.parentElement?.style.setProperty('--wait', `${Math.round(at - now)}ms`);
      block.dataset.open = 'in';
      const done = () => {
        running.delete(animation);
        for (const name of ['mask-image', 'mask-repeat', 'mask-position', 'mask-origin', 'mask-clip']) block.style.removeProperty(name);
      };
      animation.finished.then(done, done);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        observer.unobserve(target);
        open(target as HTMLElement);
      }
    }, { rootMargin: '0px 0px -16% 0px' });
    blocks.forEach((block) => observer.observe(block));
    return () => {
      observer.disconnect();
      running.forEach((animation) => animation.cancel());
      blocks.forEach((block) => { delete block.dataset.open; });
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
