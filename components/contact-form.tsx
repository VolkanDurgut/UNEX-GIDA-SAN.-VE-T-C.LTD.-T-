'use client';

import { useState } from 'react';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ lang = 'tr' }: { lang?: Lang }) {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const t = translations[lang].contactForm;

  const update = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');

    try {
      const { error } = await supabase.from('mesaj_formu').insert({
        ad_soyad: form.name,
        email: form.email,
        telefon: form.phone || null,
        konu: form.subject,
        mesaj: form.message,
        dil: lang,
      });

      if (error) {
        console.error('Mesaj formu gönderim hatası:', error);
        setStatus('error');
        return;
      }

      setStatus('sent');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      // Ağ hatası, CORS, vb. supabase-js tarafından { error } olarak değil,
      // doğrudan exception olarak fırlatılabilir. Bunu yakalamazsak buton
      // sonsuza kadar "Gönderiliyor..." durumunda takılı kalır ve kullanıcı
      // hiçbir geri bildirim görmez — bu yüzden try/catch şart.
      console.error('Mesaj formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const isSent = status === 'sent';
  const isSending = status === 'sending';
  const isError = status === 'error';

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="eyebrow">{t.eyebrow}</p>
      <h3>{t.title}</h3>
      <p className="form-intro">{t.intro}</p>
      <div className="form-row">
        <label>
          {t.nameLabel}
          <input required placeholder={t.namePlaceholder} value={form.name} onChange={update('name')} disabled={isSending || isSent} />
        </label>
        <label>
          {t.emailLabel}
          <input required type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={update('email')} disabled={isSending || isSent} />
        </label>
      </div>
      <div className="form-row">
        <label>
          {t.phoneLabel}
          <input placeholder={t.phonePlaceholder} value={form.phone} onChange={update('phone')} disabled={isSending || isSent} />
        </label>
        <label>
          {t.subjectLabel}
          <input required placeholder={t.subjectPlaceholder} value={form.subject} onChange={update('subject')} disabled={isSending || isSent} />
        </label>
      </div>
      <label>
        {t.messageLabel}
        <textarea required rows={5} placeholder={t.messagePlaceholder} value={form.message} onChange={update('message')} disabled={isSending || isSent} />
      </label>
      <button className="button button-gold" type="submit" disabled={isSending || isSent}>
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