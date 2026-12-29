'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { certificates } from '@/lib/data';
import { useArrive } from '@/lib/use-arrive';
import type { Lang } from '@/lib/translations';
import s from './certificate-gallery.module.css';

const text = {
  tr: { open: 'belgesini görüntüle', close: 'Kapat', previous: 'Önceki belge', next: 'Sonraki belge', full: 'Tam boy aç', valid: 'Geçerlilik' },
  en: { open: 'view certificate', close: 'Close', previous: 'Previous certificate', next: 'Next certificate', full: 'Open full size', valid: 'Valid until' },
};

const fileOf = (file: string) => `/media/belgeler/${file}.webp`;

/** Yelpaze: her kartın, ilk satırın ortasındaki desteye uzaklığı bir kez ölçülür. */
function stack(list: HTMLElement) {
  const cards = [...list.children] as HTMLElement[];
  const top = cards[0].offsetTop;
  cards.forEach((card, i) => {
    const k = i - (cards.length - 1) / 2;
    card.style.setProperty('--x', `${(list.clientWidth - card.offsetWidth) / 2 - (card.offsetLeft - list.offsetLeft)}px`);
    card.style.setProperty('--y', `${top - card.offsetTop}px`);
    card.style.setProperty('--k', `${k}`);
    card.style.setProperty('--n', `${Math.abs(k)}`);
  });
}

/** Belge kartları; tıklanınca belge büyük açılır (Esc, ok tuşları ve dışarı tıklama çalışır).
 *  `files` verilirse yalnızca o belgeler, yatay satırlar hâlinde listelenir; büyük görünümde hepsi gezilir. */
export function CertificateGallery({ lang, files }: { lang: Lang; files?: string[] }) {
  const t = text[lang];
  const list = useRef<HTMLUListElement>(null);
  useArrive(list, 30, files ? undefined : stack);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;
  const active = certificates[index ?? 0];
  const date = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const titleOf = ({ name, edition }: (typeof certificates)[number]) => (edition.length === 4 ? `${name[lang]}:${edition}` : name[lang]);
  // Fareyle kapatınca kartta odak çerçevesi kalmasın; klavyede odak karta döner.
  const close = (event: React.MouseEvent) => {
    setIndex(null);
    if (event.detail) requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur());
  };
  const move = (step: number) => setIndex((i) => ((i ?? 0) + step + certificates.length) % certificates.length);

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

  return (
    <>
      <ul ref={list} className={files ? s.rows : s.grid}>
        {certificates.map((certificate, i) => (!files || files.includes(certificate.file)) && (
          <li key={certificate.file}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`${titleOf(certificate)}, ${t.open}`}>
              <span className={s.paper}>
                <Image src={fileOf(certificate.file)} alt="" fill sizes="(max-width: 700px) 42vw, (max-width: 1000px) 28vw, 210px" />
              </span>
              <strong>{titleOf(certificate)}</strong>
              <span>{certificate.label[lang]}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={isOpen ? titleOf(active) : undefined}
        onClose={() => setIndex(null)}
        onClick={(event) => { if (!(event.target as HTMLElement).closest('img, button, a, p')) close(event); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        {isOpen && (
          <>
            <div className={s.view}>
              <Image key={active.file} src={fileOf(active.file)} alt={`${titleOf(active)}, ${active.label[lang]}`} width={1400} height={1980} sizes="(max-width: 700px) 100vw, 900px" />
            </div>
            <div className={s.caption}>
              <p>
                <strong>{titleOf(active)}</strong> {active.label[lang]}
                <small>{t.valid}: {date.format(new Date(active.valid))}</small>
              </p>
              <a href={fileOf(active.file)} target="_blank" rel="noopener noreferrer">{t.full} <ExternalLink size={16} aria-hidden /></a>
            </div>
            <button type="button" className={`${s.control} ${s.previous}`} onClick={() => move(-1)} aria-label={t.previous}><ChevronLeft aria-hidden /></button>
            <button type="button" className={`${s.control} ${s.next}`} onClick={() => move(1)} aria-label={t.next}><ChevronRight aria-hidden /></button>
            <button type="button" className={`${s.control} ${s.close}`} onClick={close} aria-label={t.close}><X aria-hidden /></button>
          </>
        )}
      </dialog>
    </>
  );
}
