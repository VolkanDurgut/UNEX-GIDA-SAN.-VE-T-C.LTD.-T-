'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import s from './about-cover.module.css';

// "UNEX": Poppins 800 harf konturları; telefonda iki satıra bölünür. `letters`: her harfin x, y, en, boy değeri.
const words = [
  {
    className: s.wide,
    box: [2547, 712],
    stem: [1438, 352],
    letters: [[0, 0, 607, 712], [647, 0, 653, 705], [1340, 0, 451, 705], [1831, 0, 716, 705]],
    path: 'M195 0V409Q195 466 222 497Q248 528 302 528Q356 528 384 496Q411 465 411 409V0H607V409Q607 506 566 574Q525 643 454 678Q384 712 298 712Q212 712 144 678Q77 643 38 575Q0 507 0 409V0ZM1300 705H1104L843 311V705H647V0H843L1104 399V0H1300ZM1536 157V272H1761V421H1536V548H1791V705H1340V0H1791V157ZM2316 705 2179 506 2062 705H1839L2068 344L1831 0H2062L2195 194L2309 0H2532L2306 355L2547 705Z',
  },
  {
    className: s.tall,
    box: [1304, 1477],
    stem: [98, 1124],
    letters: [[0, 0, 607, 712], [651, 0, 653, 705], [0, 772, 451, 705], [495, 772, 716, 705]],
    path: 'M195 0V409Q195 466 222 497Q248 528 302 528Q356 528 384 496Q411 465 411 409V0H607V409Q607 506 566 574Q525 643 454 678Q384 712 298 712Q212 712 144 678Q77 643 38 575Q0 507 0 409V0ZM1304 705H1108L847 311V705H651V0H847L1108 399V0H1304ZM196 929V1044H421V1193H196V1320H451V1477H0V772H451V929ZM980 1477 843 1278 726 1477H503L732 1116L495 772H726L859 966L973 772H1196L970 1127L1211 1477Z',
  },
];
const STEM_WIDTH = 196;
const PHOTO_RATIO = 2400 / 1183;
const START_SCALE = 1.45;
const START_LIFT = .22;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/**
 * Hakkımızda kapağı: ekip fotoğrafı dev UNEX harflerinin içinden görünür. Kaydırdıkça E harfinin
 * içine girilir, fotoğraf tam ekran olur; ekrana sığmıyorsa ekip boyunca yana kayar.
 */
export function AboutCover({ photoAlt, teamTitle, children }: { photoAlt: string; teamTitle: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    const stage = section?.firstElementChild as HTMLElement | null;
    const photo = section?.querySelector<HTMLElement>('[data-photo]');
    const image = photo?.querySelector('img');
    if (!section || !stage || !photo || !image) return;

    let active = true;
    const open = () => { if (active) section.dataset.open = 'true'; };
    image.decode().then(open, open);
    const timer = setTimeout(open, 2500);

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => { active = false; clearTimeout(timer); };

    let frame = 0, last = 0, shown = -1;
    const target = () => {
      const { top, height } = section.getBoundingClientRect();
      return clamp(-top / Math.max(1, height - stage.clientHeight));
    };
    const draw = (progress: number) => {
      const width = stage.clientWidth, height = stage.clientHeight;
      const narrow = width < height;
      const zoom = clamp(progress / (narrow ? .42 : .7));
      const pan = smooth(clamp((progress - (narrow ? .4 : .66)) / (narrow ? .56 : .32)));

      const { box, stem } = words[narrow ? 1 : 0];
      const svg = stage.querySelectorAll('svg')[narrow ? 1 : 0];
      const unit = svg.clientWidth / box[0];
      const end = 1.12 * Math.max(width / (STEM_WIDTH * unit), height / (600 * unit));
      const scale = Math.exp(Math.log(end) * smooth(zoom));
      // E harfinin gövdesi bulunduğu yerden ekranın ortasına gelir.
      const center = [(width / 2 - (width - svg.clientWidth) / 2) / unit, (height / 2 - svg.getBoundingClientRect().top + stage.getBoundingClientRect().top) / unit];
      const move = (scale - 1) / (end - 1);
      const x = stem[0] + (center[0] - stem[0]) * Math.sqrt(move);
      const y = stem[1] + (center[1] - stem[1]) * Math.sqrt(move);
      svg.firstElementChild?.setAttribute('transform', `translate(${x - stem[0] * scale} ${y - stem[1] * scale}) scale(${scale})`);
      svg.querySelector<SVGElement>('[data-shade]')!.style.opacity = String(clamp(1 - zoom * 2.2));

      const settle = smooth(clamp(zoom * 1.15));
      const photoWidth = Math.max(width, height * PHOTO_RATIO);
      const overflow = photoWidth - width;
      // Harflerin içinde fotoğrafın ortası görünür; tam ekranda sığmayan bölüm soldan sağa geçilir.
      const at = .52 + (.05 + pan * .93 - .52) * settle;
      photo.style.transform = `translate3d(${-overflow * at}px, ${-START_LIFT * (1 - settle) * height}px, 0) scale(${START_SCALE + (1 - START_SCALE) * settle})`;
      photo.style.transformOrigin = `${overflow * at + width / 2}px 50%`;

      stage.style.setProperty('--copy', String(clamp(1 - zoom * 4)));
      stage.style.setProperty('--team', String(smooth(clamp((zoom - .86) / .14))));
      stage.toggleAttribute('data-entered', zoom > .3);
      svg.style.visibility = zoom >= 1 ? 'hidden' : 'visible';
    };
    const step = (now: number) => {
      const dt = clamp((now - last) / 1000, 0, .05);
      last = now;
      const goal = target();
      shown += (goal - shown) * (1 - Math.exp(-dt * 11));
      if (Math.abs(goal - shown) < .0004) shown = goal;
      draw(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const resize = () => { shown = target(); draw(shown); };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    addEventListener('scroll', wake, { passive: true });
    return () => {
      active = false;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('scroll', wake);
    };
  }, []);

  return (
    <section ref={root} className={`ph-hero-g2 ${s.cover}`}>
      <div className={s.stage}>
        <div className={s.photo} data-photo>
          <Image src="/media/hakkimizda/ekip.jpg" alt={photoAlt} fill preload quality={88} sizes="(max-aspect-ratio: 2/1) 203vh, 100vw" />
          <h2 className={s.team}>{teamTitle}</h2>
        </div>
        {words.map(({ className, box, letters, path }) => (
          <svg key={className} className={className} viewBox={`0 0 ${box[0]} ${box[1]}`} aria-hidden="true">
            <g>
              {letters.map(([x, y, width, height]) => (
                <rect key={`${x}-${y}`} className={s.shutter} x={x - 3} y={y - 3} width={width + 6} height={height + 6} />
              ))}
              <g data-shade>
                {[4, 9, 15, 22].map((offset) => <path key={offset} className={s.shade} transform={`translate(${offset * .55} ${offset})`} fillRule="evenodd" d={`M-900-900H3500V2400H-900Z${path}`} />)}
              </g>
              <path className={s.paper} fillRule="evenodd" d={`M-9000-9000H12000V12000H-9000Z${path}`} />
            </g>
          </svg>
        ))}
        <div className={s.copy}>{children}</div>
      </div>
      <div className={s.still}>
        <h2>{teamTitle}</h2>
        <Image src="/media/hakkimizda/ekip.jpg" alt="" width={2400} height={1183} quality={88} sizes="88vw" />
      </div>
    </section>
  );
}
