'use client';

import { useId, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';
import { contactFormOptions } from './contact-form-options';
import s from './contact-message.module.css';

const SECTION_ID = 'mesaj';
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Mesaj alanına iner ve ad alanına odaklanır (başka sayfadan "?form=message" ile gelindiğinde de). */
export function focusMessage() {
  const section = document.getElementById(SECTION_ID);
  section?.scrollIntoView();
  section?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: true });
}

type Field = 'name' | 'email' | 'phone' | 'message';

/** "Bize yazın": solda departmanlar (`children`), sağda mesaj formu. Kayıt `mesaj_formu` tablosuna gider. */
export function ContactMessage({ lang, inert, onFeedback, children }: {
  lang: Lang;
  inert: boolean;
  onFeedback: (button: HTMLButtonElement) => void;
  children: ReactNode;
}) {
  const t = translations[lang].contactMessage;
  const form = translations[lang].contactForm;
  const wizard = translations[lang].contactWizard;
  const feedback = contactFormOptions(lang).find(({ key }) => key === 'feedback');
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', phone: '', message: '' });
  const [subject, setSubject] = useState<string>(t.subjects[0]);
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const id = useId();

  const wrong = (field: Field) => field === 'email' ? !validEmail(values.email.trim()) : field !== 'phone' && !values[field].trim();
  const required = ['name', 'email', 'message'] as const;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setChecked(true);
    const missing = required.find(wrong);
    if (missing) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${missing}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const { error } = await supabase.from('mesaj_formu').insert({
        ad_soyad: values.name.trim(),
        email: values.email.trim(),
        telefon: values.phone.trim() || null,
        konu: subject,
        mesaj: values.message.trim(),
        dil: lang,
      });
      if (error) throw error;
      setStatus('sent');
    } catch (error) {
      console.error('Mesaj formu gönderim hatası:', error);
      setStatus('error');
    }
  };

  const field = (name: Field) => ({
    name,
    id: `${id}-${name}`,
    value: values[name],
    onChange: (event: { target: { value: string } }) => setValues((old) => ({ ...old, [name]: event.target.value })),
    'aria-required': name !== 'phone',
    'aria-invalid': (checked && wrong(name)) || undefined,
    'aria-describedby': checked && wrong(name) ? `${id}-error` : undefined,
  });

  return (
    <section id={SECTION_ID} className={s.section} aria-labelledby={`${id}-title`} inert={inert || undefined}>
      <div className={s.directory}>{children}</div>
      <div className={s.panel}>
        <h2 id={`${id}-title`}>{t.title} <em>{t.titleEm}</em></h2>
        {status === 'sent' ? (
          <div className={s.sent} role="status">
            <Check aria-hidden="true" />
            <h3>{form.sentCta}</h3>
            <p>{wizard.successIntro}</p>
            <button type="button" className={s.link} onClick={() => { setStatus('idle'); setChecked(false); setValues((old) => ({ ...old, message: '' })); }}>{t.again}</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <fieldset>
              <legend>{form.subjectLabel}</legend>
              {t.subjects.map((one) => (
                <label key={one}><input type="radio" name="subject" value={one} checked={one === subject} onChange={() => setSubject(one)} /><span>{one}</span></label>
              ))}
            </fieldset>
            <label htmlFor={`${id}-name`}>{form.nameLabel}<input type="text" autoComplete="name" maxLength={120} {...field('name')} /></label>
            <div className={s.pair}>
              <label htmlFor={`${id}-email`}>{form.emailLabel}<input type="email" autoComplete="email" maxLength={120} {...field('email')} /></label>
              <label htmlFor={`${id}-phone`}>{t.phoneOptional}<input type="tel" autoComplete="tel" maxLength={40} {...field('phone')} /></label>
            </div>
            <label htmlFor={`${id}-message`}>{form.messageLabel}<textarea rows={3} maxLength={4000} {...field('message')} /></label>
            <p id={`${id}-error`} className={s.error} role="alert">
              {status === 'error' ? form.errorCta : checked && required.some(wrong) ? wizard.stepError : ''}
            </p>
            <div className={s.actions}>
              <button type="submit" className={s.send} disabled={status === 'sending'}>
                {status === 'sending' ? form.sendingCta : form.submitCta} <ArrowUpRight aria-hidden="true" />
              </button>
              <button type="button" className={s.link} aria-haspopup="dialog" onClick={(event) => onFeedback(event.currentTarget)}>{feedback?.title}</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
