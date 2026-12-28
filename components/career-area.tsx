'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions } from './contact-form-options';
import { Reveal } from './motion-primitives';
import s from './career-area.module.css';

/** Unex'te Kariyer: tavandan asılı yaka kartları fareyle salınır ve birbirini iter; ortadaki kart adayındır. */
export function CareerArea({ lang, inert, onApply }: { lang: Lang; inert: boolean; onApply: (button: HTMLButtonElement) => void }) {
  const t = translations[lang].jobForm;
  const description = contactFormOptions(lang).find(({ key }) => key === 'application')?.description;
  const root = useRef<HTMLElement>(null);
  const cards = [t.badgeTeams[0], t.badgeTeams[1], null, t.badgeTeams[2], t.badgeTeams[3]];

  // Her kart bir sarkaçtır; komşusuna yaklaşınca onu iter. Hepsi durunca döngü de durur.
  useEffect(() => {
    const section = root.current;
    if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hangers = [...section.querySelectorAll<HTMLElement>('[data-hanger]')];
    const state = hangers.map(() => ({ angle: 0, speed: 0 }));
    let frame = 0, last = 0, greeted = false;
    const step = (now: number) => {
      const dt = Math.min(.032, Math.max(0, (now - last) / 1000));
      last = now;
      state.forEach((one, index) => {
        let force = -one.angle * (13 + index * 1.3) - one.speed * 1.05;
        // Açı büyüdükçe sola gider: soldaki komşunun açısı benimkinden küçükse kartlar üst üste biner.
        const left = state[index - 1], right = state[index + 1];
        if (left && one.angle - left.angle > 5) force -= (one.angle - left.angle - 5) * 16;
        if (right && right.angle - one.angle > 5) force += (right.angle - one.angle - 5) * 16;
        one.speed += force * dt;
      });
      state.forEach((one, index) => {
        one.angle += one.speed * dt;
        hangers[index].style.transform = `rotate(${one.angle.toFixed(3)}deg)`;
      });
      const resting = state.every(({ angle, speed }) => Math.abs(angle) < .03 && Math.abs(speed) < .06);
      frame = resting ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || greeted) return;
      greeted = true;
      state.forEach((one, index) => { one.speed += 30 - index * 5; });
      wake();
    }, { threshold: .3 });
    observer.observe(section);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !event.movementX) return;
      const { left } = section.getBoundingClientRect();
      hangers.forEach((hanger, index) => {
        const reach = Math.max(0, 1 - Math.abs(event.clientX - left - hanger.offsetLeft - hanger.offsetWidth / 2) / (hanger.offsetWidth * .95));
        state[index].speed = Math.min(60, Math.max(-60, state[index].speed - event.movementX * .42 * reach));
      });
      wake();
    };
    section.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <section ref={root} id={lang === 'tr' ? 'kariyer' : 'careers'} className={s.career} aria-labelledby="career-title" inert={inert || undefined}>
      {cards.map((team) => (
        <div key={team ?? 'you'} className={s.hanger} data-hanger data-you={team ? undefined : ''} aria-hidden="true">
          <i />
          <div className={s.badge}>
            <Image src="/logo.png" alt="" width={300} height={279} sizes="160px" />
            {team ? <b>{team}</b> : (
              <>
                <svg viewBox="0 0 100 100"><circle cx="50" cy="37" r="19" /><path d="M12 100C12 72 28 62 50 62S88 72 88 100Z" /></svg>
                <b>{t.badgeName}</b>
              </>
            )}
          </div>
        </div>
      ))}
      <Reveal className={s.text}>
        <h2 id="career-title">{t.title} <em>{t.titleEm}</em></h2>
        <p>{description}</p>
        <button type="button" aria-haspopup="dialog" onClick={(event) => onApply(event.currentTarget)}>
          {t.applyCta} <ArrowUpRight aria-hidden="true" />
        </button>
      </Reveal>
    </section>
  );
}
