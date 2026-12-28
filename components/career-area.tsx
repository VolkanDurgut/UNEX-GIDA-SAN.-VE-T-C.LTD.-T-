import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions } from './contact-form-options';
import { Reveal } from './motion-primitives';
import s from './career-area.module.css';

/** Unex'te Kariyer: ekip fotoğrafı ekranı kaplar, kaydırdıkça yavaşça yaklaşır; başvuru formu pencerede açılır. */
export function CareerArea({ lang, inert, onApply }: { lang: Lang; inert: boolean; onApply: (button: HTMLButtonElement) => void }) {
  const t = translations[lang].jobForm;
  const description = contactFormOptions(lang).find(({ key }) => key === 'application')?.description;

  return (
    <section id={lang === 'tr' ? 'kariyer' : 'careers'} className={s.career} aria-labelledby="career-title" inert={inert || undefined}>
      <div className={s.photo}><Image src="/media/hakkimizda/ekip.jpg" alt={t.teamAlt} fill quality={88} sizes="(max-width: 900px) 220vw, 110vw" /></div>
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
