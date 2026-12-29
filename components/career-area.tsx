import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions } from './contact-form-options';
import { Prose, TextReveal, Words } from './text-reveal';
import s from './career-area.module.css';

/** Unex'te Kariyer: ekip fotoğrafı ekranı kaplar, kaydırdıkça yavaşça yaklaşır; başvuru formu pencerede açılır. */
export function CareerArea({ lang, inert, onApply }: { lang: Lang; inert: boolean; onApply: (button: HTMLButtonElement) => void }) {
  const t = translations[lang].jobForm;
  const description = contactFormOptions(lang).find(({ key }) => key === 'application')?.description;

  return (
    <section id={lang === 'tr' ? 'kariyer' : 'careers'} className={s.career} aria-labelledby="career-title" inert={inert || undefined}>
      <div className={s.photo}><Image src="/media/hakkimizda/ekip.jpg" alt={t.teamAlt} fill quality={88} sizes="(max-width: 900px) 220vw, 110vw" /></div>
      <TextReveal className={s.text}>
        <h2 id="career-title"><Words>{t.title}</Words> <em><Words gold from={t.title.split(' ').length}>{t.titleEm}</Words></em></h2>
        <p><Prose>{description ?? ''}</Prose></p>
        <button type="button" aria-haspopup="dialog" onClick={(event) => onApply(event.currentTarget)}>
          {t.applyCta} <ArrowUpRight aria-hidden="true" />
        </button>
      </TextReveal>
    </section>
  );
}
