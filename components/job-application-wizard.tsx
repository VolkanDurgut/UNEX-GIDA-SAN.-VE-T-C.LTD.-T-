'use client';

import { useRef, useState } from 'react';
import { ArrowRight, AlertTriangle, Check, FileText, X } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { sendForm } from '@/lib/send-form';
import { WizardShowcase } from './wizard-showcase';
import type { WizardFormKey } from './contact-form-options';
import { PrivacyNote } from './privacy-note';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type FieldError = 'required' | 'email' | 'cvType' | 'cvSize' | null;

/* Unex'te Kariyer: tek ekran, dört alan ve isteğe bağlı CV. `is_basvuru_cv` tablosuna yazılır, CV özel depoda durur
   ve e-postaya eklenir (bkz. app/api/form). 4 MB: Netlify'ın tek istekte kabul ettiği üst sınıra göre. */
const MAX_CV_BYTES = 4 * 1024 * 1024;
const CV_EXTENSIONS = ['pdf', 'doc', 'docx'];

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const cvExtension = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot + 1).toLowerCase();
};

type JobApplicationWizardProps = {
  lang?: Lang;
  onClose: () => void;
  onNavigateToForm: (key: WizardFormKey) => void;
};

export function JobApplicationWizard({ lang = 'tr', onClose, onNavigateToForm }: JobApplicationWizardProps) {
  const t = translations[lang].jobForm;
  const w = translations[lang].contactWizard;

  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<FieldError>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cv, setCv] = useState<File | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const isSending = status === 'sending';
  const isSent = status === 'sent';

  function pickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    event.target.value = '';
    if (!file) return;
    if (!CV_EXTENSIONS.includes(cvExtension(file.name))) {
      setCv(null);
      setError('cvType');
      return;
    }
    if (file.size > MAX_CV_BYTES) {
      setCv(null);
      setError('cvSize');
      return;
    }
    setCv(file);
    setError(null);
  }

  function clearFile() {
    setCv(null);
    if (error === 'cvType' || error === 'cvSize') setError(null);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isSending) return;

    if (!firstName.trim() || !lastName.trim() || !phone.trim() || !email.trim()) {
      setError('required');
      return;
    }
    if (!isValidEmail(email.trim())) {
      setError('email');
      return;
    }

    setError(null);
    setStatus('sending');
    try {
      await sendForm('application', lang, { firstName, lastName, phone, email }, cv);
      setStatus('sent');
    } catch (err) {
      console.error('İş başvuru formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const errorMessage =
    error === 'email' ? t.emailError : error === 'cvType' ? t.cvTypeError : error === 'cvSize' ? t.cvSizeError : t.requiredError;

  return (
    <div className="wizard-layout">
      <WizardShowcase lang={lang} currentForm="application" onNavigateToForm={onNavigateToForm} />

      <div className="wizard-form-pane job-wizard">
        <p className="eyebrow">{t.eyebrow}</p>
        <h3>
          {t.title} {t.titleEm}
        </h3>

        {isSent ? (
          <div className="wizard-success">
            <span className="wizard-success-icon">
              <Check size={28} />
            </span>
            <h4>{t.sentCta}</h4>
            <p>{t.sentIntro}</p>
            <button type="button" className="button button-status-outline" onClick={onClose}>
              {w.closeCta}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="wizard-row-grid wizard-row-grid-2">
              <label>
                {t.firstNameLabel}
                <input required maxLength={80} autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} disabled={isSending} />
              </label>
              <label>
                {t.lastNameLabel}
                <input required maxLength={80} autoComplete="family-name" value={lastName} onChange={(e) => setLastName(e.target.value)} disabled={isSending} />
              </label>
            </div>
            <div className="wizard-row-grid wizard-row-grid-2">
              <label>
                {t.phoneLabel}
                <input required type="tel" maxLength={40} autoComplete="tel" placeholder={t.phonePlaceholder} value={phone} onChange={(e) => setPhone(e.target.value)} disabled={isSending} />
              </label>
              <label>
                {t.emailLabel}
                <input required type="email" maxLength={160} autoComplete="email" placeholder={t.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} disabled={isSending} />
              </label>
            </div>

            <div className="job-cv" role="group" aria-labelledby="job-cv-label">
              <span className="job-cv-label" id="job-cv-label">
                {t.cvLabel}
              </span>
              <input
                ref={fileInput}
                type="file"
                className="job-cv-input"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={pickFile}
                disabled={isSending}
                hidden
              />
              <div className="job-cv-box">
                <FileText size={18} className="job-cv-icon" aria-hidden="true" />
                <span className={`job-cv-name${cv ? ' has-file' : ''}`}>{cv ? cv.name : t.cvEmpty}</span>
                {cv && (
                  <button type="button" className="job-cv-remove" onClick={clearFile} disabled={isSending} aria-label={t.cvRemoveAria}>
                    <X size={15} />
                  </button>
                )}
                <button type="button" className="job-cv-button" onClick={() => fileInput.current?.click()} disabled={isSending}>
                  {cv ? t.cvChange : t.cvChoose}
                </button>
              </div>
              <span className="job-cv-hint">{t.cvHint}</span>
            </div>

            {error && (
              <p className="form-error" role="alert">
                <AlertTriangle size={16} /> {errorMessage}
              </p>
            )}

            <PrivacyNote lang={lang} cv />

            <div className="wizard-nav-buttons">
              <span />
              <button type="submit" className="button button-gold" disabled={isSending}>
                {isSending ? (
                  t.sendingCta
                ) : (
                  <>
                    {t.submitCta} <ArrowRight size={17} />
                  </>
                )}
              </button>
            </div>

            {status === 'error' && (
              <p className="form-error" role="alert">
                <AlertTriangle size={16} /> {t.errorCta}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
