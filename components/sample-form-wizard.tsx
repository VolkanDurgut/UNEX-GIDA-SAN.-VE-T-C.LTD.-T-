'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, AlertTriangle, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { translations, type Lang } from '@/lib/translations';
import { getCountryOptions } from '@/lib/countries';
import { products } from '@/lib/data';
import { supabase } from '@/lib/supabase';
import { WizardShowcase, type WizardFormKey } from './wizard-showcase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type FormState = {
  companyName: string;
  contactName: string;
  countryCode: string;
  city: string;
  address: string;
  taxNumber: string;
  email: string;
  phone: string;
  products: string[];
  quantity: string;
  purpose: string;
  message: string;
};

const initialState: FormState = {
  companyName: '',
  contactName: '',
  countryCode: 'TR',
  city: '',
  address: '',
  taxNumber: '',
  email: '',
  phone: '',
  products: [],
  quantity: '',
  purpose: '',
  message: '',
};

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const TOTAL_STEPS = 4;
const STEP_TRANSITION_MS = 350;

type SampleFormWizardProps = {
  lang?: Lang;
  onClose: () => void;
  onNavigateToForm: (key: WizardFormKey) => void;
};

/** Numune Talep Formu'nun wizard (modal içi, adım adım) hali. Aynı
 *  `numune_talep_formu` tablosuna, aynı alanlarla gönderim yapar — kullanıcı
 *  deneyimi 4 adıma bölünmüş: Firma Bilgileri → İletişim & Vergi →
 *  Ürünler & Detaylar → Gözden Geçir. */
export function SampleFormWizard({ lang = 'tr', onClose, onNavigateToForm }: SampleFormWizardProps) {
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState(false);
  const [productError, setProductError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState<FormState>(initialState);
  const [isStepLoading, setIsStepLoading] = useState(false);
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    };
  }, []);

  const t = translations[lang].sampleForm;
  const w = translations[lang].contactWizard;
  const sw = translations[lang].sampleWizard;

  const countryOptions = useMemo(() => getCountryOptions(lang), [lang]);
  const isTurkiye = form.countryCode === 'TR';

  const isSending = status === 'sending';
  const isSent = status === 'sent';
  const isError = status === 'error';

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const toggleProduct = (slug: string) => {
    setForm((prev) => ({
      ...prev,
      products: prev.products.includes(slug) ? prev.products.filter((p) => p !== slug) : [...prev.products, slug],
    }));
    setProductError(false);
  };

  const goNext = () => {
    if (step === 0 && !(form.companyName.trim() && form.contactName.trim() && form.city.trim() && form.address.trim())) {
      setStepError(true);
      return;
    }
    if (step === 1 && !((!isTurkiye || form.taxNumber.trim()) && isValidEmail(form.email) && form.phone.trim())) {
      setStepError(true);
      return;
    }
    if (step === 2 && form.products.length === 0) {
      setProductError(true);
      return;
    }
    setStepError(false);
    setProductError(false);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  const goBack = () => {
    setStepError(false);
    setProductError(false);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.max(s - 1, 0));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  async function handleSubmit() {
    setStatus('sending');
    try {
      const countryName = countryOptions.find((c) => c.code === form.countryCode)?.name ?? form.countryCode;

      const { error } = await supabase.from('numune_talep_formu').insert({
        firma_adi: form.companyName,
        ilgili_kisi: form.contactName,
        ulke_kodu: form.countryCode,
        ulke_adi: countryName,
        sehir: form.city,
        adres: form.address,
        vergi_no: form.taxNumber || null,
        email: form.email,
        telefon: form.phone,
        urunler: form.products,
        miktar: form.quantity || null,
        kullanim_amaci: form.purpose || null,
        mesaj: form.message || null,
        dil: lang,
      });

      if (error) {
        console.error('Numune talep formu gönderim hatası:', error);
        setStatus('error');
        return;
      }

      setStatus('sent');
    } catch (err) {
      console.error('Numune talep formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const stepLabels = [sw.step1Label, sw.step2Label, sw.step3Label, sw.step4Label];
  const countryName = countryOptions.find((c) => c.code === form.countryCode)?.name ?? form.countryCode;
  const purposeLabel = t.purposeOptions.find((o) => o.value === form.purpose)?.label;
  const selectedProductNames = products.filter((p) => form.products.includes(p.slug)).map((p) => p.name);

  return (
    <div className="wizard-layout">
      <WizardShowcase lang={lang} step={step} totalSteps={TOTAL_STEPS} currentForm="sample" onNavigateToForm={onNavigateToForm} />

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
                      {t.companyNameLabel}
                      <input
                        required
                        placeholder={t.companyNamePlaceholder}
                        value={form.companyName}
                        onChange={update('companyName')}
                        disabled={isSending}
                      />
                    </label>
                    <label>
                      {t.contactNameLabel}
                      <input
                        required
                        placeholder={t.contactNamePlaceholder}
                        value={form.contactName}
                        onChange={update('contactName')}
                        disabled={isSending}
                      />
                    </label>
                    <label>
                      {t.countryLabel}
                      <select required value={form.countryCode} onChange={update('countryCode')} disabled={isSending}>
                        {countryOptions.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {t.cityLabel}
                      <input required placeholder={t.cityPlaceholder} value={form.city} onChange={update('city')} disabled={isSending} />
                    </label>
                    <label>
                      {t.addressLabel}
                      <textarea
                        required
                        rows={2}
                        placeholder={t.addressPlaceholder}
                        value={form.address}
                        onChange={update('address')}
                        disabled={isSending}
                      />
                    </label>
                  </>
                )}

                {step === 1 && (
                  <>
                    <label>
                      {isTurkiye ? t.taxNumberLabel : t.taxNumberLabelOptional}
                      <input
                        required={isTurkiye}
                        placeholder={t.taxNumberPlaceholder}
                        value={form.taxNumber}
                        onChange={update('taxNumber')}
                        disabled={isSending}
                      />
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
                      <input required placeholder={t.phonePlaceholder} value={form.phone} onChange={update('phone')} disabled={isSending} />
                    </label>
                  </>
                )}

                {step === 2 && (
                  <>
                    <fieldset className="checkbox-fieldset">
                      <legend>{t.productsLabel}</legend>
                      <div className="checkbox-grid">
                        {products.map((product) => (
                          <label key={product.slug} className="checkbox-item">
                            <input
                              type="checkbox"
                              checked={form.products.includes(product.slug)}
                              onChange={() => toggleProduct(product.slug)}
                              disabled={isSending}
                            />
                            <span>{product.name}</span>
                          </label>
                        ))}
                      </div>
                      {productError && (
                        <p className="form-error">
                          <AlertTriangle size={16} /> {t.productsError}
                        </p>
                      )}
                    </fieldset>
                    <label>
                      {t.quantityLabel}
                      <input placeholder={t.quantityPlaceholder} value={form.quantity} onChange={update('quantity')} disabled={isSending} />
                    </label>
                    <label>
                      {t.purposeLabel}
                      <select value={form.purpose} onChange={update('purpose')} disabled={isSending}>
                        <option value="">—</option>
                        {t.purposeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {t.messageLabel}
                      <textarea rows={3} placeholder={t.messagePlaceholder} value={form.message} onChange={update('message')} disabled={isSending} />
                    </label>
                  </>
                )}

                {step === 3 && (
                  <div className="wizard-review">
                    <div className="wizard-review-row">
                      <span>{t.companyNameLabel}</span>
                      <strong>{form.companyName}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.contactNameLabel}</span>
                      <strong>{form.contactName}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.countryLabel}</span>
                      <strong>{countryName}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.cityLabel}</span>
                      <strong>{form.city}</strong>
                    </div>
                    <div className="wizard-review-row wizard-review-message">
                      <span>{t.addressLabel}</span>
                      <p>{form.address}</p>
                    </div>
                    {form.taxNumber && (
                      <div className="wizard-review-row">
                        <span>{isTurkiye ? t.taxNumberLabel : t.taxNumberLabelOptional}</span>
                        <strong>{form.taxNumber}</strong>
                      </div>
                    )}
                    <div className="wizard-review-row">
                      <span>{t.emailLabel}</span>
                      <strong>{form.email}</strong>
                    </div>
                    <div className="wizard-review-row">
                      <span>{t.phoneLabel}</span>
                      <strong>{form.phone}</strong>
                    </div>
                    <div className="wizard-review-row wizard-review-message">
                      <span>{t.productsLabel}</span>
                      <p>{selectedProductNames.join(', ')}</p>
                    </div>
                    {form.quantity && (
                      <div className="wizard-review-row">
                        <span>{t.quantityLabel}</span>
                        <strong>{form.quantity}</strong>
                      </div>
                    )}
                    {purposeLabel && (
                      <div className="wizard-review-row">
                        <span>{t.purposeLabel}</span>
                        <strong>{purposeLabel}</strong>
                      </div>
                    )}
                    {form.message && (
                      <div className="wizard-review-row wizard-review-message">
                        <span>{t.messageLabel}</span>
                        <p>{form.message}</p>
                      </div>
                    )}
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