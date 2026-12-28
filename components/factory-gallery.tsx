'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { galleryGroups, type Shot } from '@/lib/factory-tour';
import type { Lang } from '@/lib/translations';
import s from './factory-gallery.module.css';

const text = {
  tr: { eyebrow: 'FABRİKA TURU', title: 'Fabrikanın', accent: 'içinden', all: 'Tümü', filter: 'Bölümler', open: 'büyüt', close: 'Kapat', previous: 'Önceki', next: 'Sonraki' },
  en: { eyebrow: 'FACTORY TOUR', title: 'Inside', accent: 'the mill', all: 'All', filter: 'Areas', open: 'enlarge', close: 'Close', previous: 'Previous', next: 'Next' },
};
const fileOf = ({ file, video }: Shot) => `/media/fabrika-turu/${file}${video ? '-ilk' : ''}.webp`;
const all = galleryGroups.flatMap(({ shots }) => shots);

/** Fabrika galerisi: bölüme göre süzülür, tıklanınca büyür (Esc, ok tuşları ve dışarı tıklama çalışır). */
export function FactoryGallery({ lang, tabs }: { lang: Lang; tabs: ReactNode }) {
  const t = text[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [group, setGroup] = useState('');
  const [index, setIndex] = useState<number | null>(null);
  const shots = galleryGroups.find(({ id }) => id === group)?.shots ?? all;
  const isOpen = index !== null;
  const active = shots[index ?? 0];
  const move = (step: number) => setIndex((i) => ((i ?? 0) + step + shots.length) % shots.length);

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  // Videolar fareyle üzerine gelince ya da odaklanınca sessizce oynar.
  const play = (event: React.SyntheticEvent<HTMLElement>, on: boolean) => {
    const video = event.currentTarget.querySelector('video');
    if (on) video?.play().catch(() => {});
    else video?.pause();
  };

  return (
    <section className={`${s.gallery} inner-hero`} id="galeri" aria-labelledby="gallery-title">
      <header className={s.top}>
        {tabs}
        <p>{t.eyebrow}</p>
        <h1 id="gallery-title">{t.title} <em>{t.accent}</em></h1>
      </header>
      <div className={s.filters} role="group" aria-label={t.filter}>
        {[{ id: '', label: { tr: t.all, en: t.all } }, ...galleryGroups].map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={group === id} onClick={() => setGroup(id)}>{label[lang]}</button>
        ))}
      </div>
      <ul className={s.grid}>
        {shots.map((shot, i) => (
          <li key={shot.file}>
            <button type="button" aria-label={`${shot.alt[lang]}, ${t.open}`} onClick={() => setIndex(i)}
              onPointerEnter={(event) => play(event, true)} onPointerLeave={(event) => play(event, false)} onFocus={(event) => play(event, true)} onBlur={(event) => play(event, false)}>
              <span style={{ aspectRatio: shot.ratio }}>
                <Image src={fileOf(shot)} alt="" fill sizes="(max-width: 700px) 46vw, (max-width: 1100px) 46vw, 420px" />
                {shot.video && <video src={`/media/fabrika-turu/${shot.file}.mp4`} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
                {shot.video && <Play className={s.play} aria-hidden="true" />}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className={s.dialog} aria-label={isOpen ? active.alt[lang] : undefined} onClose={() => setIndex(null)}
        onClick={(event) => { if (!(event.target as HTMLElement).closest('img, video, button, p')) setIndex(null); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        {isOpen && (
          <>
            <div className={s.view}>
              {active.video
                ? <video key={active.file} src={`/media/fabrika-turu/${active.file}.mp4`} poster={fileOf(active)} muted loop autoPlay playsInline controls aria-label={active.alt[lang]} />
                : <Image key={active.file} src={fileOf(active)} alt={active.alt[lang]} width={3840} height={Math.round(3840 / active.ratio)} quality={88} sizes="100vw" />}
            </div>
            <p className={s.caption}>{active.alt[lang]} <small>{(index ?? 0) + 1} / {shots.length}</small></p>
            <button type="button" className={`${s.control} ${s.previous}`} onClick={() => move(-1)} aria-label={t.previous}><ChevronLeft aria-hidden /></button>
            <button type="button" className={`${s.control} ${s.next}`} onClick={() => move(1)} aria-label={t.next}><ChevronRight aria-hidden /></button>
            <button type="button" className={`${s.control} ${s.close}`} onClick={() => setIndex(null)} aria-label={t.close}><X aria-hidden /></button>
          </>
        )}
      </dialog>
    </section>
  );
}
