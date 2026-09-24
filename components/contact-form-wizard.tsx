'use client';

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type FormState = { name: string; email: string; phone: string; subject: string; message: string };

const initialState: FormState = { name: '', email: '', phone: '', subject: '', message: '' };

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Mesaj Gönder formunun wizard (modal içi, adım adım) hali. Aynı
 *  `mesaj_formu` tablosuna, aynı alanlarla gönderim yapar — sadece kullanıcı
 *  deneyimi 3 adıma bölünmüş: Kişisel Bilgiler → Mesajınız → Gözden Geçir. */
export function ContactFormWizard({ lang = 'tr', onClose }: { lang?: Lang; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState<FormState>(initialState);

  const t = translations[lang].contactForm;
  const w = translations[lang].contactWizard;
  const showcaseValues = translations[lang].home.together.values;

  const isSending = status === 'sending';
  const isSent = status === 'sent';
  const isError = status === 'error';

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const goNext = () => {
    if (step === 0 && !(form.name.trim() && isValidEmail(form.email))) {
      setStepError(true);
      return;
    }
    if (step === 1 && !(form.subject.trim() && form.message.trim())) {
      setStepError(true);
      return;
    }
    setStepError(false);
    setStep((s) => Math.min(s + 1, 2));
  };

  const goBack = () => {
    setStepError(false);
    setStep((s) => Math.max(s - 1, 0));
  };

  async function handleSubmit() {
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
    } catch (err) {
      console.error('Mesaj formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const stepLabels = [w.step1Label, w.step2Label, w.step3Label];
  const showcaseText = showcaseValues[step] ?? showcaseValues[0];

  return (
    <div className="wizard-layout">
      <div className="wizard-showcase">
        <div className="wizard-showcase-top">
          <span className="wizard-showcase-step">{String(step + 1).padStart(2, '0')}</span>
          <span className="wizard-showcase-total">/ 03</span>
        </div>
        <div className="wizard-showcase-body">
          <p className="wizard-showcase-eyebrow">{w.showcaseEyebrow}</p>
          <p className="wizard-showcase-text">{showcaseText}</p>
        </div>
        <p className="wizard-showcase-mark">{translations[lang].footer.mark}</p>
      </div>

      <div className="wizard-form-pane">
        <p className="eyebrow">{t.eyebrow}</p>
        <h3>{t.title}</h3>

        {!isSent && (
          <div className="wizard-steps-bar">
            {stepLabels.map((label, i) => (
              <div key={label} className={`wizard-step-dot${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}>
                <span className="wizard-step-dot-index">{i < step ? <Check size={12} /> : i + 1}</span>
                <span className="wizard-step-dot-label">{label}</span>
              </div>
            ))}
          </div>
        )}

        {isSent ? (
          <div className="wizard-success">
            <span className="wizard-success-icon">
              <Check size={28} />
            </span>
            <h4>{t.sentCta}</h4>
            <p>{w.successIntro}</p>
            <button type="button" className="button button-status-outline" onClick={onClose}>
              {w.closeCta}
            </button>
          </div>
        ) : (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="wizard-step-content"
              >
                {step === 0 && (
                  <>
                    <label>
                      {t.nameLabel}
                      <input required placeholder={t.namePlaceholder} value={form.name} onChange={update('name')} disabled={isSending} />
                    </label>
                    <label>
                      {t.emailLabel}
                      <input
                        required
                        type="email"
                        placeholder={t.emailPlaceholder}
                        value={form.email}
                        onChange={update('email')}
                        disabled={isSending}
                      />
                    </label>
                    <label>
                      {t.phoneLabel}
                      <input placeholder={t.phonePlaceholder} value={form.phone} onChange={update('phone')} disabled={isSending} />
                    </label>
                  </>
                )}

                {step === 1 && (
                  <>
                    <label>
                      {t.subjectLabel}
                      <input required placeholder={t.subjectPlaceholder} value={form.subject} onChange={update('subject')} disabled={isSending} />
                    </label>
                    <label>
                      {t.messageLabel}
                      <textarea
                        required
                        rows={6}
                        placeholder={t.messagePlaceholder}
                        value={form.message}
                        onChange={update('message')}
                        disabled={isSending}
                      />
                    </label>
                  </>
                )}

                {step === 2 && (
                  <div className="wizard-review">
                    <div className="wizard-review-row">
                      <span>{t.nameLabel}</span>
                      <strong>{form.name}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.emailLabel}</span>
                      <strong>{form.email}</strong>
                    </div>
                    {form.phone && (
                      <div className="wizard-review-row">
                        <span>{t.phoneLabel}</span>
                        <strong>{form.phone}</strong>
                      </div>
                    )}
                    <div className="wizard-review-row">
                      <span>{t.subjectLabel}</span>
                      <strong>{form.subject}</strong>
                    </div>
                    <div className="wizard-review-row wizard-review-message">
                      <span>{t.messageLabel}</span>
                      <p>{form.message}</p>
                    </div>
                  </div>
                )}

                {stepError && (
                  <p className="form-error">
                    <AlertTriangle size={16} /> {w.stepError}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="wizard-nav-buttons">
              {step > 0 ? (
                <button type="button" className="button wizard-back-button" onClick={goBack} disabled={isSending}>
                  <ArrowLeft size={16} /> {w.backCta}
                </button>
              ) : (
                <span />
              )}

              {step < 2 ? (
                <button type="button" className="button button-gold" onClick={goNext}>
                  {w.nextCta} <ArrowRight size={17} />
                </button>
              ) : (
                <button type="button" className="button button-gold" onClick={handleSubmit} disabled={isSending}>
                  {isSending ? (
                    t.sendingCta
                  ) : (
                    <>
                      {t.submitCta} <ArrowRight size={17} />
                    </>
                  )}
                </button>
              )}
            </div>

            {isError && (
              <p className="form-error">
                <AlertTriangle size={16} /> {t.errorCta}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}