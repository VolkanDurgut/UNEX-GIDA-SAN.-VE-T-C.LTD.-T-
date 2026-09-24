'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, AlertTriangle, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';
import { WizardShowcase, type WizardFormKey } from './wizard-showcase';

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

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const TOTAL_STEPS = 3;
const STEP_TRANSITION_MS = 350;

type FeedbackFormWizardProps = {
  lang?: Lang;
  onClose: () => void;
  onNavigateToForm: (key: WizardFormKey) => void;
};

/** Geri Bildirim Formu'nun wizard (modal içi, adım adım) hali. Aynı
 *  `geri_bildirim_formu` tablosuna, aynı alanlarla gönderim yapar — sadece
 *  kullanıcı deneyimi 3 adıma bölünmüş: Bildirim Bilgileri → İletişim &
 *  Mesajınız → Gözden Geçir. */
export function FeedbackFormWizard({ lang = 'tr', onClose, onNavigateToForm }: FeedbackFormWizardProps) {
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState<FormState>(initialState);
  const [isStepLoading, setIsStepLoading] = useState(false);
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    };
  }, []);

  const t = translations[lang].feedbackForm;
  const w = translations[lang].contactWizard;
  const fw = translations[lang].feedbackWizard;

  const isSending = status === 'sending';
  const isSent = status === 'sent';
  const isError = status === 'error';

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const goNext = () => {
    if (step === 0 && !(form.type && form.topic && form.department)) {
      setStepError(true);
      return;
    }
    if (step === 1 && !(form.name.trim() && isValidEmail(form.email) && form.message.trim())) {
      setStepError(true);
      return;
    }
    setStepError(false);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  const goBack = () => {
    setStepError(false);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.max(s - 1, 0));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  async function handleSubmit() {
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
    } catch (err) {
      console.error('Geri bildirim formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const stepLabels = [fw.step1Label, fw.step2Label, fw.step3Label];

  const typeLabel = t.typeOptions.find((o) => o.value === form.type)?.label ?? form.type;
  const topicLabel = t.topicOptions.find((o) => o.value === form.topic)?.label ?? form.topic;
  const departmentLabel = t.departmentOptions.find((o) => o.value === form.department)?.label ?? form.department;

  return (
    <div className="wizard-layout">
      <WizardShowcase lang={lang} step={step} totalSteps={TOTAL_STEPS} currentForm="feedback" onNavigateToForm={onNavigateToForm} />

      <div className="wizard-form-pane">
        <p className="eyebrow">{t.eyebrow}</p>
        <h3>
          {t.title} {t.titleEm}
        </h3>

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
              {isStepLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="wizard-step-loading"
                  role="status"
                  aria-live="polite"
                >
                  <Loader2 size={26} className="wizard-spinner" />
                  <span className="sr-only">{w.loadingLabel}</span>
                </motion.div>
              ) : (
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
                      {t.typeLabel}
                      <select required value={form.type} onChange={update('type')} disabled={isSending}>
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
                      <select required value={form.topic} onChange={update('topic')} disabled={isSending}>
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
                    <label>
                      {t.departmentLabel}
                      <select required value={form.department} onChange={update('department')} disabled={isSending}>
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
                  </>
                )}

                {step === 1 && (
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
                    <label>
                      {t.messageLabel}
                      <textarea
                        required
                        rows={5}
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
                      <span>{t.typeLabel}</span>
                      <strong>{typeLabel}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.topicLabel}</span>
                      <strong>{topicLabel}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.departmentLabel}</span>
                      <strong>{departmentLabel}</strong>
                    </div>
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
              )}
            </AnimatePresence>

            <div className="wizard-nav-buttons">
              {step > 0 ? (
                <button type="button" className="button wizard-back-button" onClick={goBack} disabled={isSending || isStepLoading}>
                  <ArrowLeft size={16} /> {w.backCta}
                </button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS - 1 ? (
                <button type="button" className="button button-gold" onClick={goNext} disabled={isStepLoading}>
                  {w.nextCta} <ArrowRight size={17} />
                </button>
              ) : (
                <button type="button" className="button button-gold" onClick={handleSubmit} disabled={isSending || isStepLoading}>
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