'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './shipment-journey.module.css';

const UNIT = 20;
const move = (x: number, y: number, z = 0) => [(x - y) * 0.866 * UNIT, (x + y) * 0.5 * UNIT - z * UNIT] as const;
/** a–b aralığında 0'dan 1'e yumuşak geçiş. */
const ramp = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const starts = [0, 0.2, 0.4, 0.7];

/** Kaydırdıkça ilerleyen sevkiyat sahnesi. Yazılar düz metindir; azaltılmış harekette alt alta listelenir. */
export function ShipmentJourney({ steps, label, children }: { steps: readonly { title: string; text: string }[]; label: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = root.current!;
    const part = Object.fromEntries(['camera', 'ship', 'pallet', 'truck', 'cables', 'container', 'trolley'].map((k) => [k, section.querySelector<SVGElement>(`[data-${k}]`)!]));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shown = -1, frame = 0;

    // Çizim genişliğe göre dolar; kısa ekranlarda sahnenin tamamı görünsün diye kamera uzaklaşır.
    let fit = 1;
    const measure = () => {
      const { width, height } = part.camera.ownerSVGElement!.getBoundingClientRect();
      const scale = Math.max(width / 1400, height / 700);
      fit = Math.min(1, Math.max(0.62, height / scale / 620), width / scale / 620);
    };
    measure();

    const draw = (p: number) => {
      const shift = (name: string, x: number, y: number, z = 0) => part[name].setAttribute('transform', `translate(${move(x, y, z).map((n) => n.toFixed(1)).join(' ')})`);
      const truck = 12 + ramp(p, 0.36, 0.7) * 89.7;
      const load = ramp(p, 0.12, 0.27);
      const lift = ramp(p, 0.72, 0.78), across = ramp(p, 0.77, 0.86), lower = ramp(p, 0.85, 0.91), sail = ramp(p, 0.92, 1);
      const box = { x: truck + 0.3 + sail * 26, y: across * -15.5, z: 1.25 + lift * 16 - lower * 7.85 };
      shift('pallet', 5 + load * 11, 0.3);
      part.pallet.style.visibility = load === 1 ? 'hidden' : 'visible';
      shift('truck', truck + sail * -14, 0);
      shift('container', box.x, box.y, box.z);
      shift('ship', sail * 26, 0);
      shift('trolley', 0, across * -15.5 + 1.2);
      const hook = lift > 0 && lower < 1;
      const top = (x: number) => move(x, box.y + 1.25, 25.2), low = (x: number) => move(x, box.y + 1.25, box.z + 2.7);
      part.cables.setAttribute('d', hook ? [106.9, 109.1].map((x, i) => `M${top(x).join(' ')}L${low(box.x + (i ? 9 : 3)).join(' ')}`).join('') : '');

      // Kamera altın konteyneri izler.
      const toTruck = ramp(p, 0.18, 0.3), toPort = ramp(p, 0.66, 0.78);
      const eye = [12.5 + toTruck * 5.5 + (truck - 12) * 0.985, -3 + toTruck * 2 - toPort * 7, 4.5 - toTruck * 1.5 + toPort * 6];
      const zoom = (1.35 + toTruck * 0.1 - ramp(p, 0.38, 0.5) * 0.15 - toPort * 0.52) * fit;
      const [cx, cy] = move(eye[0] + sail * 24, eye[1] - sail * 3, eye[2]);
      part.camera.setAttribute('transform', `scale(${zoom.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy + 22).toFixed(1)})`);
      setActive(starts.filter((s) => p >= s - 0.001).length - 1);
    };
    const target = () => {
      const { top, height } = section.getBoundingClientRect();
      return Math.min(1, Math.max(0, -top / (height - innerHeight)));
    };
    const tick = () => {
      const goal = target();
      shown = shown < 0 || Math.abs(goal - shown) < 0.0006 ? goal : shown + (goal - shown) * 0.16;
      draw(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const resize = () => { measure(); shown = -1; wake(); };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    if (reduce) { draw(0.3); return; }
    wake();
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', wake); removeEventListener('resize', resize); };
  }, []);

  const go = (i: number) => {
    const { top, height } = root.current!.getBoundingClientRect();
    scrollTo({ top: scrollY + top + (height - innerHeight) * (starts[i] + (i ? 0.06 : 0)), behavior: 'smooth' });
  };

  return (
    <section ref={root} className={styles.journey} aria-label={label}>
      <div className={styles.stage}>
        <div className={styles.scene}>{children}</div>
        <ol className={styles.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title} data-active={i === active || undefined} data-past={i < active || undefined}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
        <div className={styles.progress}>
          {steps.map(({ title }, i) => <button key={title} type="button" aria-label={title} aria-current={i === active ? 'step' : undefined} onClick={() => go(i)} />)}
        </div>
      </div>
    </section>
  );
}
