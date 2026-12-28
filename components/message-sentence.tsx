'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';
import { contactFormOptions } from './contact-form-options';
import { Reveal } from './motion-primitives';
import s from './message-sentence.module.css';

const SECTION_ID = 'mesaj';
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Mesaj alanına iner ve ilk boşluğa odaklanır (başka sayfadan "?form=message" ile gelindiğinde de). */
export function focusMessage() {
  const section = document.getElementById(SECTION_ID);
  section?.scrollIntoView({ block: 'center' });
  section?.querySelector('input')?.focus({ preventScroll: true });
}

type Field = 'name' | 'subject' | 'email' | 'phone';

/** Mesaj formu tek bir cümledir: ziyaretçi boşlukları doldurur. Kayıt `mesaj_formu` tablosuna gider. */
export function MessageSentence({ lang, inert, onFeedback }: { lang: Lang; inert: boolean; onFeedback: (button: HTMLButtonElement) => void }) {
  const t = translations[lang].messageSentence;
  const form = translations[lang].contactForm;
  const wizard = translations[lang].contactWizard;
  const feedback = contactFormOptions(lang).find(({ key }) => key === 'feedback');
  const [values, setValues] = useState<Record<Field, string>>({ name: '', subject: t.subjects[0], email: '', phone: '' });
  const [note, setNote] = useState('');
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const id = useId();

  const wrong = (field: Field) => (field === 'name' && !values.name.trim()) || (field === 'email' && !validEmail(values.email.trim()));
  const set = (field: Field) => (event: { target: { value: string } }) => setValues((old) => ({ ...old, [field]: event.target.value }));
  const sentence = () => t.template
    .replace(lang === 'tr' ? ' veya [phone]' : ' or [phone]', values.phone.trim() ? `${lang === 'tr' ? ' veya' : ' or'} ${values.phone.trim()}` : '')
    .replace(/\[(\w+)\]/g, (_, field: Field) => values[field].trim());

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setChecked(true);
    const missing = (['name', 'email'] as const).find(wrong);
    if (missing) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${missing}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const { error } = await supabase.from('mesaj_formu').insert({
        ad_soyad: values.name.trim(),
        email: values.email.trim(),
        telefon: values.phone.trim() || null,
        konu: values.subject,
        mesaj: note.trim() || sentence(),
        dil: lang,
      });
      if (error) throw error;
      setStatus('sent');
    } catch (error) {
      console.error('Mesaj formu gönderim hatası:', error);
      setStatus('error');
    }
  };

  const labels: Record<Field, string> = { name: form.nameLabel, subject: form.subjectLabel, email: form.emailLabel, phone: t.phoneOptional };
  const blank = (field: Field) => field === 'subject' ? (
    <span key={field} className={s.blank} data-value={values.subject}>
      <select name={field} aria-label={labels.subject} value={values.subject} onChange={set(field)}>
        {t.subjects.map((subject) => <option key={subject}>{subject}</option>)}
      </select>
    </span>
  ) : (
    <span key={field} className={s.blank} data-value={values[field] || t[field]} data-wrong={(checked && wrong(field)) || undefined}>
      <input
        name={field}
        type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
        autoComplete={field === 'phone' ? 'tel' : field}
        aria-label={labels[field]}
        aria-required={field !== 'phone'}
        aria-invalid={(checked && wrong(field)) || undefined}
        aria-describedby={checked && wrong(field) ? `${id}-error` : undefined}
        maxLength={120}
        placeholder={t[field]}
        value={values[field]}
        onChange={set(field)}
      />
    </span>
  );

  return (
    <section id={SECTION_ID} className={s.section} aria-label={contactFormOptions(lang)[0].title} inert={inert || undefined}>
      {status === 'sent' ? (
        <div className={s.sent} role="status">
          <Check aria-hidden="true" />
          <h2>{form.sentCta}</h2>
          <p>{wizard.successIntro}</p>
          <button type="button" onClick={() => { setStatus('idle'); setChecked(false); setNote(''); }}>{t.again}</button>
        </div>
      ) : (
        <Reveal>
          <form onSubmit={submit} noValidate>
            <p className={s.sentence}>
              {t.template.split(/(\[\w+\][.,]?)/).map((part, index) => {
                const field = part.match(/^\[(\w+)\]([.,]?)$/);
                return field ? <span key={index} className={s.keep}>{blank(field[1] as Field)}{field[2]}</span> : part;
              })}
            </p>
            <textarea aria-label={t.note} placeholder={t.note} rows={2} maxLength={4000} value={note} onChange={(event) => setNote(event.target.value)} />
            <div className={s.actions}>
              <button type="submit" className={s.send} disabled={status === 'sending'}>
                {status === 'sending' ? form.sendingCta : form.submitCta} <ArrowUpRight aria-hidden="true" />
              </button>
              <button type="button" className={s.feedback} aria-haspopup="dialog" onClick={(event) => onFeedback(event.currentTarget)}>{feedback?.title}</button>
              <p id={`${id}-error`} role="alert">
                {status === 'error' ? form.errorCta : checked && (wrong('name') || wrong('email')) ? wizard.stepError : ''}
              </p>
            </div>
          </form>
        </Reveal>
      )}
    </section>
  );
}
