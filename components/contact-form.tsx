'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';

export function ContactForm({ lang = 'tr' }: { lang?: Lang }) {
  const [sent, setSent] = useState(false);
  const t = translations[lang].contactForm;

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <p className="eyebrow">{t.eyebrow}</p>
      <h3>{t.title}</h3>
      <p className="form-intro">{t.intro}</p>
      <div className="form-row">
        <label>
          {t.nameLabel}
          <input required placeholder={t.namePlaceholder} />
        </label>
        <label>
          {t.emailLabel}
          <input required type="email" placeholder={t.emailPlaceholder} />
        </label>
      </div>
      <div className="form-row">
        <label>
          {t.phoneLabel}
          <input placeholder={t.phonePlaceholder} />
        </label>
        <label>
          {t.subjectLabel}
          <input required placeholder={t.subjectPlaceholder} />
        </label>
      </div>
      <label>
        {t.messageLabel}
        <textarea required rows={5} placeholder={t.messagePlaceholder} />
      </label>
      <button className="button button-gold" type="submit">
        {sent ? (
          <>
            {t.sentCta} <Check size={17} />
          </>
        ) : (
          <>
            {t.submitCta} <ArrowRight size={17} />
          </>
        )}
      </button>
    </form>
  );
}