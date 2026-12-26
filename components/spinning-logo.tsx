'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import styles from './spinning-logo.module.css';

/** Kaydırılan piksel başına dönüş (derece). */
const TURN = 0.3;
/** Logo hedef açıyı en çok bu kadar geriden izler; hızlı kaydırmada savrulmaz. */
const LEAD = 200;

/** Kaydırdıkça kendi ekseninde dönen logo. Kaydırma yalnızca hedef açıyı ilerletir; logo hedefi her karede
 *  yumuşak izler. Kaydırma durunca aynı yönde en yakın düz konuma gider. Arka yüzde de logo düz okunur,
 *  bu yüzden yarım tur da düz konumdur. */
export function SpinningLogo({ hidden }: { hidden: boolean }) {
  const logo = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = logo.current;
    if (!node || reduce) return;
    let last = window.scrollY, angle = 0, goal = 0, direction = 1, moved = 0, before = 0, frame = 0;

    const tick = (now: number) => {
      const step = Math.min(Math.max(now - before, 0), 50) / 1000;
      before = now;
      if (now - moved > 110) goal = direction > 0 ? Math.ceil((goal - 25) / 180) * 180 : Math.floor((goal + 25) / 180) * 180;
      angle += (goal - angle) * (1 - Math.exp(-step * 7));
      const done = now - moved > 110 && Math.abs(goal - angle) < 0.2;
      if (done) angle = goal = 0;
      node.style.transform = done ? '' : `rotateY(${angle.toFixed(2)}deg)`;
      frame = done ? 0 : requestAnimationFrame(tick);
    };
    const scroll = () => {
      const delta = window.scrollY - last;
      last = window.scrollY;
      // Sayfa değişimi gibi anlık sıçramalar dönüş sayılmaz.
      if (!delta || Math.abs(delta) > window.innerHeight) return;
      direction = Math.sign(delta);
      goal = Math.min(angle + LEAD, Math.max(angle - LEAD, goal + delta * TURN));
      moved = performance.now();
      if (!frame) { before = moved; frame = requestAnimationFrame(tick); }
    };
    addEventListener('scroll', scroll, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', scroll); node.style.transform = ''; };
  }, [reduce]);

  const style = { opacity: hidden ? 0 : 1, transition: 'opacity .15s' };
  return (
    <div className={styles.logo}>
      <div ref={logo} className={styles.faces}>
        <Image src="/logo.png" alt="Unex Gıda" width={64} height={64} priority className="brand-logo" style={style} />
        <Image src="/logo.png" alt="" width={64} height={64} priority className={styles.back} style={style} />
      </div>
    </div>
  );
}
