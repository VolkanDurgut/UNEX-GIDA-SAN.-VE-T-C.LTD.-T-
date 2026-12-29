'use client';

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { isFlying, landBag, liftBag } from '@/lib/flying-bag';
import { flourScenes, type FlourSceneName } from '@/lib/flour-scenes';
import { useTransition } from './transition-context';
import styles from './flour-cover.module.css';

export type SceneItem = { slug: string; src: string; href?: string; food?: boolean };

type FlourCoverProps = {
  /** `liste`: 16 un bir arada; `urun`: tek çuval ve yanında o unla yapılan ürün. */
  scene: FlourSceneName;
  /** Sahnedeki sırayla (arkadan öne, soldan sağa); yatay ve dikey düzen için ayrı ayrı. */
  items: { wide: SceneItem[]; tall: SceneItem[] };
  children: ReactNode;
};

/** Un manzarası kapağı: gün doğarken çuvallar unun içinden yükselir. Yazı hareketsizdir.
 *  Zemin görseli ve maskeler aynı sahneden üretildi; maske, çuvalın una gömülen kısmını saklar. */
export function FlourCover({ scene, items, children }: FlourCoverProps) {
  const cover = useRef<HTMLElement>(null);
  const { skipNextTransitionRef } = useTransition();
  const bag = scene === 'urun' ? items.wide[0].slug : '';

  // Ürünlerimiz sayfasından uçarak gelen çuval, buradaki yerine iner (lib/flying-bag.ts).
  useLayoutEffect(() => {
    const node = cover.current;
    if (!node || !bag || !isFlying(bag)) return;
    node.dataset.landing = 'true';
    const target = [...node.querySelectorAll<HTMLImageElement>(`[data-bag="${bag}"] img`)].find((image) => image.offsetParent);
    if (target) landBag(bag, target, () => { node.dataset.landing = 'done'; });
    else delete node.dataset.landing;
  }, [bag]);

  useEffect(() => {
    const node = cover.current;
    if (!node) return;
    const rise = () => { node.dataset.lit = 'true'; };
    const images = [...node.querySelectorAll('img')].filter((image) => image.offsetParent);
    Promise.all(images.map((image) => image.decode().catch(() => undefined))).then(rise);
    const timer = setTimeout(rise, 2500);
    return () => clearTimeout(timer);
  }, []);

  const stage = (layout: 'wide' | 'tall') => {
    const name = layout === 'wide' ? scene : `${scene}-dikey` as const;
    const { rows } = flourScenes[name];
    const file = (part = '') => `url(/media/urunler/un/${name}${part}.webp)`;
    const starts = rows.map((_, r) => rows.slice(0, r).reduce((sum, row) => sum + row.length, 0));
    return (
      <div className={`${styles.stage} ${styles[layout]}`} style={{ backgroundImage: file(), '--base': flourScenes[name].base } as CSSProperties}>
        {rows.map((row, r) => (
          <div key={r} className={styles.row} style={{ maskImage: file(`-${r + 1}`) }}>
            {row.map(([x, bottom, width], i) => {
              const item = items[layout][starts[r] + i];
              const style = { left: `${x}%`, bottom: `${100 - bottom}%`, width: `${width}%`, '--delay': `${.35 + r * .32 + Math.abs(i - (row.length - 1) / 2) * .09}s` } as CSSProperties;
              const image = <Image src={item.src} alt="" width={item.food ? 1000 : 770} height={item.food ? 800 : 1160} sizes={layout === 'wide' ? `${Math.ceil(width)}vw` : `${Math.ceil(width * 1.1)}vw`} />;
              const className = `${styles.item} ${item.food ? styles.food : ''}`;
              return item.href
                ? (
                  <Link
                    key={item.slug}
                    className={className}
                    style={style}
                    href={item.href}
                    tabIndex={-1}
                    onClick={(event) => {
                      const { currentTarget: link } = event;
                      if (liftBag(event, item.slug, link.querySelector('img'), link.closest<HTMLElement>(`.${styles.scene}`))) skipNextTransitionRef.current = true;
                    }}
                  >{image}</Link>
                )
                : <span key={item.slug + i} data-bag={item.food ? undefined : item.slug} className={className} style={style}>{image}</span>;
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section ref={cover} className={`page-hero ph-hero ph-hero-g2 inner-hero ${styles.cover}`}>
      <div className={styles.scene} aria-hidden="true">
        {stage('wide')}
        {stage('tall')}
        <div className={styles.night} />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.copy}>{children}</div>
    </section>
  );
}
