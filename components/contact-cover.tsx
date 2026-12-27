'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import s from './contact-cover.module.css';

/** Kapak: mühürlü zarf açılır, içinden mektup yükselir; sayfa başlığı mektubun üzerindedir.
 *  Zarf bütünüyle çizimdir (her ekranda net). Hareket bir kez oynar ve durur. */
export function ContactCover({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = cover.current;
    if (!node) return;
    const open = () => { node.dataset.open = 'true'; };
    Promise.all([...node.querySelectorAll('img')].map((image) => image.decode().catch(() => undefined))).then(open);
    const timer = setTimeout(open, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={cover} className={`ph-hero-g2 ${s.cover}`}>
      <div className={s.envelope}>
        <div className={s.inside} aria-hidden="true" />
        <div className={s.flap} aria-hidden="true">
          <div className={s.lining}><i /></div>
          <div className={s.outside}><svg viewBox="0 0 1000 312" preserveAspectRatio="none"><path d="M0 0H1000L531 296Q500 316 469 296Z" /></svg></div>
          <span className={s.seal}><Image src="/logo.png" alt="" width={256} height={256} sizes="120px" preload /></span>
        </div>
        <div className={s.slot}><div className={s.letter}>{children}</div></div>
        <svg className={s.pocket} viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="zarf-yan" x1="0" x2="1"><stop offset="0" stopColor="#f7ebd6" /><stop offset="1" stopColor="#ecdabb" /></linearGradient>
            <linearGradient id="zarf-yan-2" x1="1" x2="0"><stop offset="0" stopColor="#f7ebd6" /><stop offset="1" stopColor="#ecdabb" /></linearGradient>
            <linearGradient id="zarf-alt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fdf6ea" /><stop offset="1" stopColor="#f1e2c8" /></linearGradient>
            <filter id="zarf-golge" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-5" stdDeviation="9" floodColor="#6b4a14" floodOpacity=".28" /></filter>
          </defs>
          <path d="M0 0L500 330L0 600Z" fill="url(#zarf-yan)" />
          <path d="M1000 0L500 330L1000 600Z" fill="url(#zarf-yan-2)" />
          <path d="M0 600L466 292Q500 270 534 292L1000 600Z" fill="url(#zarf-alt)" filter="url(#zarf-golge)" />
        </svg>
      </div>
    </section>
  );
}
