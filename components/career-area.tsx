'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions } from './contact-form-options';
import { Reveal } from './motion-primitives';
import s from './career-area.module.css';

/** Unex'te Kariyer: solda üretim ekibi, ortada tavandan asılı, fareye tepki veren isimlik, sağda başvuru düğmesi. */
export function CareerArea({ lang, inert, onApply }: { lang: Lang; inert: boolean; onApply: (button: HTMLButtonElement) => void }) {
  const t = translations[lang].jobForm;
  const description = contactFormOptions(lang).find(({ key }) => key === 'application')?.description;
  const root = useRef<HTMLElement>(null);
  const badge = useRef<HTMLDivElement>(null);

  // İsimlik sarkaç gibi salınır; durunca döngü de durur.
  useEffect(() => {
    const section = root.current, hanger = badge.current;
    if (!section || !hanger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let angle = 0, speed = 0, frame = 0, last = 0, greeted = false;
    const step = (now: number) => {
      const dt = Math.min(.032, Math.max(0, (now - last) / 1000));
      last = now;
      speed += (-angle * 15 - speed * 1.15) * dt;
      angle += speed * dt;
      hanger.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      const resting = Math.abs(angle) < .03 && Math.abs(speed) < .05;
      frame = resting ? 0 : requestAnimationFrame(step);
    };
    const push = (amount: number) => {
      speed = Math.min(46, Math.max(-46, speed + amount));
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || greeted) return;
      greeted = true;
      push(42);
    }, { threshold: .35 });
    observer.observe(section);
    const move = (event: PointerEvent) => { if (event.pointerType === 'mouse') push(event.movementX * .12); };
    section.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <section ref={root} id={lang === 'tr' ? 'kariyer' : 'careers'} className={s.career} aria-labelledby="career-title" inert={inert || undefined}>
      <div className={s.photo}>
        <Image src="/media/tur/paketleme.webp" fill quality={88} sizes="(max-width: 900px) 160vw, 100vw"
          alt={lang === 'tr' ? 'Paketleme hattında çalışan Unex ekibi' : 'The Unex team at work on the packing line'} />
      </div>
      <div ref={badge} className={s.hanger} aria-hidden="true">
        <i />
        <div className={s.badge}>
          <Image src="/logo.png" alt="" width={300} height={279} sizes="160px" />
          <svg viewBox="0 0 100 100"><circle cx="50" cy="37" r="19" /><path d="M12 100C12 72 28 62 50 62S88 72 88 100Z" /></svg>
          <b>{t.badgeName}</b>
        </div>
      </div>
      <div className={s.text}>
        <Reveal>
          <h2 id="career-title">{t.title} <em>{t.titleEm}</em></h2>
          <p>{description}</p>
          <button type="button" aria-haspopup="dialog" onClick={(event) => onApply(event.currentTarget)}>
            {t.applyCta} <ArrowUpRight aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
