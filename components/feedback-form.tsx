'use client';

import { useState } from 'react';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type FormState = {
  type: string;
  topic: string;
  department: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = { type: '', topic: '', department: '', name: '', email: '', phone: '', message: '' };

export function FeedbackForm({ lang = 'tr' }: { lang?: Lang }) {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState<FormState>(initialState);
  const t = translations[lang].feedbackForm;

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');

    try {
      const { error } = await supabase.from('geri_bildirim_formu').insert({
        bildirim_sahibi_turu: form.type,
        konu: form.topic,
        bolum: form.department,
        ad_soyad: form.name,
        email: form.email,
        telefon: form.phone || null,
        mesaj: form.message,
        dil: lang,
      });

      if (error) {
        console.error('Geri bildirim formu gönderim hatası:', error);
        setStatus('error');
        return;
      }

      setStatus('sent');
      setForm(initialState);
    } catch (err) {
      console.error('Geri bildirim formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const isSent = status === 'sent';
  const isSending = status === 'sending';
  const isError = status === 'error';
  const isDisabled = isSending || isSent;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="eyebrow">{t.eyebrow}</p>
      <h3>
        {t.title}
        <br />
        <em>{t.titleEm}</em>
      </h3>
      <p className="form-intro">{t.intro}</p>

      <div className="form-row">
        <label>
          {t.typeLabel}
          <select required value={form.type} onChange={update('type')} disabled={isDisabled}>
            <option value="" disabled>
              —
            </option>
            {t.typeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.topicLabel}
          <select required value={form.topic} onChange={update('topic')} disabled={isDisabled}>
            <option value="" disabled>
              —
            </option>
            {t.topicOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        {t.departmentLabel}
        <select required value={form.department} onChange={update('department')} disabled={isDisabled}>
          <option value="" disabled>
            —
          </option>
          {t.departmentOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="form-row">
        <label>
          {t.nameLabel}
          <input required placeholder={t.namePlaceholder} value={form.name} onChange={update('name')} disabled={isDisabled} />
        </label>
        <label>
          {t.emailLabel}
          <input required type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={update('email')} disabled={isDisabled} />
        </label>
      </div>
      <label>
        {t.phoneLabel}
        <input placeholder={t.phonePlaceholder} value={form.phone} onChange={update('phone')} disabled={isDisabled} />
      </label>
      <label>
        {t.messageLabel}
        <textarea required rows={5} placeholder={t.messagePlaceholder} value={form.message} onChange={update('message')} disabled={isDisabled} />
      </label>

      <button className="button button-gold" type="submit" disabled={isDisabled}>
        {isSent ? (
          <>
            {t.sentCta} <Check size={17} />
          </>
        ) : isSending ? (
          t.sendingCta
        ) : (
          <>
            {t.submitCta} <ArrowRight size={17} />
          </>
        )}
      </button>
      {isError && (
        <p className="form-error">
          <AlertTriangle size={16} /> {t.errorCta}
        </p>
      )}
    </form>
  );
}