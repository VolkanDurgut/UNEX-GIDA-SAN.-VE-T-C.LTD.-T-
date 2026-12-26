'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { meetingHref, premiumContent } from '@/lib/premium-content';
import { createRevolvingDoor } from './revolving-door';
import s from './meeting-invite.module.css';

/** Bölümün kaydırma payında kapıdan geçişin bittiği yer; kalan payda yazı okunur. */
const DOOR_END = .74;

/**
 * Kaydırdıkça döner kapıdan karşılama salonuna girilir; yazı, salona varınca belirir.
 * Son karede çizim yerini aynı fotoğrafa bırakır. Çizim yalnızca kaydırırken çalışır.
 * JavaScript, WebGL2 yoksa ya da azaltılmış harekette bölüm salon fotoğrafıyla açık görünür.
 */
export function MeetingInvite({ lang, contactHref }: { lang: Lang; contactHref: string }) {
  const ref = useRef<HTMLElement>(null);
  const door = useRef<HTMLCanvasElement>(null);
  const tr = lang === 'tr';
  const { cta } = premiumContent[lang];

  useEffect(() => {
    const section = ref.current, canvas = door.current;
    if (!section || !canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let draw: ((progress: number) => void) | undefined;
    let frame = 0, shown = -1, last = 0, closed = false;
    section.dataset.door = 'loading';

    const measure = () => {
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3_200_000 / (canvas.clientWidth * canvas.clientHeight)));
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
    };
    const update = (now: number) => {
      const step = Math.min(.05, Math.max(0, (now - last) / 1000));
      last = now;
      const box = section.getBoundingClientRect();
      const goal = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      // Kapı kaydırmayı izler; çok hızlı kaydırılsa da geçiş bir saniyeden kısa sürmez.
      const change = (goal - shown) * (1 - Math.exp(-step * 9)), limit = step * DOOR_END;
      shown = shown < 0 || Math.abs(goal - shown) < .0004 ? goal : shown + Math.min(limit, Math.max(-limit, change));
      const walk = Math.min(1, shown / DOOR_END);
      draw?.(walk * walk * (3 - 2 * walk) * .5 + walk * .5);
      section.style.setProperty('--open', Math.min(1, Math.max(0, (shown - DOOR_END + .06) / .14)).toFixed(3));
      section.style.setProperty('--rest', Math.min(1, Math.max(0, (shown - DOOR_END) / .12)).toFixed(3));
      section.dataset.inside = String(walk === 1);
      frame = shown === goal ? 0 : requestAnimationFrame(update);
    };
    const wake = () => { if (draw && !frame) { last = performance.now(); frame = requestAnimationFrame(update); } };
    const resize = () => { measure(); shown = -1; wake(); };
    const fail = () => {
      draw = undefined;
      delete section.dataset.door;
      section.style.removeProperty('--open');
      section.style.removeProperty('--rest');
    };
    // Kapı, bölüme yaklaşılınca hazırlanır.
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      createRevolvingDoor(canvas, '/media/unex-karsilama-4k.webp').then((ready) => {
        if (closed) return;
        draw = ready;
        section.dataset.door = 'ready';
        resize();
      }).catch(() => { if (!closed) fail(); });
    }, { rootMargin: '1800px' });
    watch.observe(section);
    canvas.addEventListener('webglcontextlost', fail);
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', resize);
    return () => {
      closed = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      canvas.removeEventListener('webglcontextlost', fail);
      removeEventListener('scroll', wake);
      removeEventListener('resize', resize);
      fail();
    };
  }, []);

  return (
    <section ref={ref} id="meeting" className={s.invite} aria-labelledby="invite-heading">
      <div className={s.stage}>
        <div className={s.window}>
          <Image src="/media/unex-karsilama-4k.webp" fill sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
            alt={tr ? 'Unex karşılama salonu, ışıklı logo ve buğday başakları' : 'Unex reception hall with the illuminated logo and wheat ears'} />
        </div>
        <canvas ref={door} className={s.door} aria-hidden="true" />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.copy}>
          <span className={s.kicker}>UNEX GIDA</span>
          <h2 id="invite-heading"><span>{tr ? 'Birlikte Yeni' : 'Let’s Create'}</span>{' '}
            <strong>{tr ? 'Fırsatlar Yaratalım.' : 'New Opportunities Together.'}</strong>
          </h2>
          <div className={s.rest}>
            <p>{tr ? 'Unex, yeni iş ortaklarını Tekirdağ’daki tesisinde ağırlar.' : 'Unex welcomes new business partners to its mill in Tekirdağ.'}</p>
            <div className={s.actions}>
              <Link href={meetingHref(lang)} className={s.primary}><CalendarDays size={19} aria-hidden />{cta.meeting}</Link>
              <Link href={contactHref}>{cta.contact} <ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
