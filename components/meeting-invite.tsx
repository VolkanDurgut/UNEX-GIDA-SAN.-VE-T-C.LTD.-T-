'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { meetingHref, premiumContent } from '@/lib/premium-content';
import s from './meeting-invite.module.css';

/**
 * Kaydırdıkça ışıklı logoyu çerçeveleyen pencereden karşılama salonuna açılır.
 * Kaydırma yalnızca --open ve --rest değişkenlerini günceller; ikisi de
 * varsayılan olarak 1'dir, bu yüzden JavaScript olmadan bölüm açık görünür.
 */
export function MeetingInvite({ lang, contactHref }: { lang: Lang; contactHref: string }) {
  const ref = useRef<HTMLElement>(null);
  const tr = lang === 'tr';
  const { cta } = premiumContent[lang];

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      const opening = Math.min(1, progress / .7);
      section.style.setProperty('--open', (1 - (1 - opening) ** 3).toFixed(4));
      section.style.setProperty('--rest', Math.min(1, Math.max(0, (progress - .45) / .3)).toFixed(3));
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      removeEventListener('scroll', request);
      if (entry.isIntersecting) addEventListener('scroll', request, { passive: true });
      request();
    });
    update();
    observer.observe(section);
    addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, []);

  return (
    <section ref={ref} id="meeting" className={s.invite} aria-labelledby="invite-heading">
      <div className={s.stage}>
        <div className={s.window}>
          <Image src="/media/unex-karsilama-4k.webp" fill sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
            alt={tr ? 'Unex karşılama salonu, ışıklı logo ve buğday başakları' : 'Unex reception hall with the illuminated logo and wheat ears'} />
        </div>
        <div className={s.copy}>
          <span className={s.kicker}>UNEX GIDA</span>
          <h2 id="invite-heading"><span>{tr ? 'Birlikte Yeni' : 'Let’s Create'}</span>{' '}
            <strong>{tr ? 'Fırsatlar Yaratalım.' : 'New Opportunities Together.'}</strong>
          </h2>
          <div className={s.rest}>
            <p>{tr ? 'Ürünlerimizi, üretim kabiliyetlerimizi ve iş birliği fırsatlarımızı birlikte değerlendirelim.' : 'Let’s explore our products, production capabilities and ways to work together.'}</p>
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
