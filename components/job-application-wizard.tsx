'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, AlertTriangle, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { translations, type Lang } from '@/lib/translations';
import { supabase } from '@/lib/supabase';
import { WizardShowcase, type WizardFormKey } from './wizard-showcase';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type StepError = 'required' | 'tc' | 'email' | 'date' | null;

/* İş Başvuru ve Bilgi Formu (Faz 70) — kaynak: şirketin "Başvuru Formu.docx"
   belgesi. Alan adları/sırası o belgeyle birebir aynıdır (Fotoğraf alanı,
   kullanıcı kararıyla web formuna alınmadı). Başvurular `is_basvuru_formu`
   tablosuna yazılır (bkz. Supabase migration: create_is_basvuru_formu). */

const FAMILY_KEYS = ['es', 'anne', 'baba', 'cocuk_1', 'cocuk_2', 'cocuk_3', 'cocuk_4'] as const;
const EDUCATION_KEYS = ['ilkogretim', 'lise', 'yuksekogretim', 'lisansustu', 'diger'] as const;
type FamilyKey = (typeof FAMILY_KEYS)[number];
type EducationKey = (typeof EDUCATION_KEYS)[number];

type FamilyRow = { name: string; age: string; occupation: string };
type EducationRow = { school: string; grade: string };
type JobRow = { workplace: string; duration: string; reason: string };
type RefRow = { name: string; phone: string };

type FormState = {
  fullName: string;
  birthPlace: string;
  birthDate: string;
  gender: '' | 'erkek' | 'kadin';
  tcNo: string;
  phone: string;
  email: string;
  military: '' | 'yapti' | 'muaf' | 'tecilli' | 'yapmadi';
  address: string;
  marital: '' | 'evli' | 'bekar' | 'dul';
  family: Record<FamilyKey, FamilyRow>;
  education: Record<EducationKey, EducationRow>;
  languages: string[];
  computer: string[];
  license: string;
  jobs: JobRow[];
  references: RefRow[];
  health: string;
  travel: string;
  smokeAlcohol: string;
  criminal: string;
  hobbies: string;
  position: string;
  requestedSalary: string;
  lastSalary: string;
  declaration: boolean;
};

const blankFamily = (): FamilyRow => ({ name: '', age: '', occupation: '' });
const blankEducation = (): EducationRow => ({ school: '', grade: '' });

const createInitialState = (): FormState => ({
  fullName: '',
  birthPlace: '',
  birthDate: '',
  gender: '',
  tcNo: '',
  phone: '',
  email: '',
  military: '',
  address: '',
  marital: '',
  family: Object.fromEntries(FAMILY_KEYS.map((k) => [k, blankFamily()])) as Record<FamilyKey, FamilyRow>,
  education: Object.fromEntries(EDUCATION_KEYS.map((k) => [k, blankEducation()])) as Record<EducationKey, EducationRow>,
  languages: ['', ''],
  computer: ['', '', ''],
  license: '',
  jobs: [0, 1, 2].map(() => ({ workplace: '', duration: '', reason: '' })),
  references: [0, 1, 2].map(() => ({ name: '', phone: '' })),
  health: '',
  travel: '',
  smokeAlcohol: '',
  criminal: '',
  hobbies: '',
  position: '',
  requestedSalary: '',
  lastSalary: '',
  declaration: false,
});

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** T.C. kimlik numarası doğrulaması: 11 hane, ilk hane 0 değil ve resmi
 *  sağlama (10. ve 11. hane) algoritması. */
function isValidTckn(value: string) {
  if (!/^[1-9][0-9]{10}$/.test(value)) return false;
  const d = value.split('').map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const tenth = (((odd * 7 - even) % 10) + 10) % 10;
  const eleventh = d.slice(0, 10).reduce((sum, n) => sum + n, 0) % 10;
  return d[9] === tenth && d[10] === eleventh;
}

const TOTAL_STEPS = 6;
const STEP_TRANSITION_MS = 350;

type JobApplicationWizardProps = {
  lang?: Lang;
  onClose: () => void;
  onNavigateToForm: (key: WizardFormKey) => void;
};

/** İş Müracaat Formu'nun wizard (modal içi, adım adım) hali. 6 adım: Kimlik →
 *  Aile → Eğitim & Yetkinlik → İş Deneyimi (+ referanslar) → Kişisel & Görev →
 *  Gözden Geçir (+ beyan onayı). */
export function JobApplicationWizard({ lang = 'tr', onClose, onNavigateToForm }: JobApplicationWizardProps) {
  const [step, setStep] = useState(0);
  const [stepError, setStepError] = useState<StepError>(null);
  const [declarationError, setDeclarationError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState<FormState>(createInitialState);
  const [isStepLoading, setIsStepLoading] = useState(false);
  const [todayIso] = useState(() => new Date().toLocaleDateString('en-CA'));
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    };
  }, []);

  const t = translations[lang].jobForm;
  const w = translations[lang].contactWizard;

  const isSending = status === 'sending';
  const isSent = status === 'sent';
  const isError = status === 'error';

  const setField = <K extends keyof FormState>(field: K, value: FormState[K]) => setForm((prev) => ({ ...prev, [field]: value }));
  const text = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(field, event.target.value as never);
  const setFamily = (key: FamilyKey, field: keyof FamilyRow, value: string) =>
    setForm((prev) => ({ ...prev, family: { ...prev.family, [key]: { ...prev.family[key], [field]: value } } }));
  const setEducation = (key: EducationKey, field: keyof EducationRow, value: string) =>
    setForm((prev) => ({ ...prev, education: { ...prev.education, [key]: { ...prev.education[key], [field]: value } } }));
  const setListItem = (field: 'languages' | 'computer', index: number, value: string) =>
    setForm((prev) => ({ ...prev, [field]: prev[field].map((item, i) => (i === index ? value : item)) }));
  const setJob = (index: number, field: keyof JobRow, value: string) =>
    setForm((prev) => ({ ...prev, jobs: prev.jobs.map((row, i) => (i === index ? { ...row, [field]: value } : row)) }));
  const setReference = (index: number, field: keyof RefRow, value: string) =>
    setForm((prev) => ({ ...prev, references: prev.references.map((row, i) => (i === index ? { ...row, [field]: value } : row)) }));

  const validateStep = (): StepError => {
    if (step === 0) {
      const requiredOk =
        form.fullName.trim() &&
        form.birthPlace.trim() &&
        form.birthDate &&
        form.gender &&
        form.tcNo &&
        form.phone.trim() &&
        form.email.trim() &&
        form.address.trim();
      if (!requiredOk) return 'required';
      if (form.birthDate < '1900-01-01' || form.birthDate > todayIso) return 'date';
      if (!isValidTckn(form.tcNo)) return 'tc';
      if (!isValidEmail(form.email.trim())) return 'email';
    }
    if (step === 4 && !form.position.trim()) return 'required';
    return null;
  };

  const goNext = () => {
    const error = validateStep();
    if (error) {
      setStepError(error);
      return;
    }
    setStepError(null);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  const goBack = () => {
    setStepError(null);
    setDeclarationError(false);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.max(s - 1, 0));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  const trimmed = (value: string) => value.trim();
  const orNull = (value: string) => value.trim() || null;

  const buildPayload = () => {
    const familyRows = FAMILY_KEYS.map((key) => ({
      iliski: key,
      ad_soyad: trimmed(form.family[key].name),
      yas: trimmed(form.family[key].age),
      meslek_okul: trimmed(form.family[key].occupation),
    })).filter((row) => row.ad_soyad || row.yas || row.meslek_okul);

    const educationRows = EDUCATION_KEYS.map((key) => ({
      seviye: key,
      okul_bolum: trimmed(form.education[key].school),
      mezuniyet: trimmed(form.education[key].grade),
    })).filter((row) => row.okul_bolum || row.mezuniyet);

    const jobRows = form.jobs
      .map((row) => ({ isyeri_gorev: trimmed(row.workplace), sure: trimmed(row.duration), ayrilis_sebebi: trimmed(row.reason) }))
      .filter((row) => row.isyeri_gorev || row.sure || row.ayrilis_sebebi);

    const referenceRows = form.references
      .map((row) => ({ ad_soyad_isyeri: trimmed(row.name), telefon: trimmed(row.phone) }))
      .filter((row) => row.ad_soyad_isyeri || row.telefon);

    return {
      ad_soyad: trimmed(form.fullName),
      dogum_yeri: trimmed(form.birthPlace),
      dogum_tarihi: form.birthDate,
      cinsiyet: form.gender,
      tc_kimlik_no: form.tcNo,
      telefon: trimmed(form.phone),
      email: trimmed(form.email),
      askerlik_durumu: form.military || null,
      adres: trimmed(form.address),
      medeni_durum: form.marital || null,
      aile: familyRows,
      egitim: educationRows,
      yabanci_dil: form.languages.map(trimmed).filter(Boolean),
      bilgisayar: form.computer.map(trimmed).filter(Boolean),
      surucu_belgesi: orNull(form.license),
      is_deneyimi: jobRows,
      referanslar: referenceRows,
      saglik_sorunu: orNull(form.health),
      seyahat_engeli: orNull(form.travel),
      sigara_alkol: orNull(form.smokeAlcohol),
      adli_sicil: orNull(form.criminal),
      hobiler: orNull(form.hobbies),
      basvurulan_gorev: trimmed(form.position),
      talep_edilen_ucret: orNull(form.requestedSalary),
      son_ucret: orNull(form.lastSalary),
      beyan_onayi: form.declaration,
      dil: lang,
    };
  };

  async function handleSubmit() {
    if (!form.declaration) {
      setDeclarationError(true);
      return;
    }
    setDeclarationError(false);
    setStatus('sending');
    try {
      const { error } = await supabase.from('is_basvuru_formu').insert(buildPayload());

      if (error) {
        console.error('İş başvuru formu gönderim hatası:', error);
        setStatus('error');
        return;
      }

      setStatus('sent');
    } catch (err) {
      console.error('İş başvuru formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const stepLabels = t.steps;
  const errorMessage =
    stepError === 'tc' ? t.tcError : stepError === 'email' ? t.emailError : stepError === 'date' ? t.dateError : w.stepError;

  const optionLabel = (options: readonly { value: string; label: string }[], value: string) => options.find((o) => o.value === value)?.label;

  const reviewRow = (label: string, value: string | undefined | null, multiline = false) => {
    if (!value) return null;
    return multiline ? (
      <div className="wizard-review-row wizard-review-message" key={label}>
        <span>{label}</span>
        <p>{value}</p>
      </div>
    ) : (
      <div className="wizard-review-row" key={label}>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    );
  };

  const payloadPreview = step === 5 ? buildPayload() : null;

  return (
    <div className="wizard-layout">
      <WizardShowcase lang={lang} step={step} totalSteps={TOTAL_STEPS} currentForm="application" onNavigateToForm={onNavigateToForm} />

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
            <p>{t.sentIntro}</p>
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
                  {/* ===== 1 — Kimlik Bilgileri ===== */}
                  {step === 0 && (
                    <>
                      <h4 className="wizard-section-title">{t.identityTitle}</h4>
                      <label>
                        {t.fullNameLabel}
                        <input required maxLength={120} placeholder={t.fullNamePlaceholder} value={form.fullName} onChange={text('fullName')} disabled={isSending} />
                      </label>
                      <div className="wizard-row-grid wizard-row-grid-2">
                        <label>
                          {t.birthPlaceLabel}
                          <input required maxLength={80} value={form.birthPlace} onChange={text('birthPlace')} disabled={isSending} />
                        </label>
                        <label>
                          {t.birthDateLabel}
                          <input required type="date" min="1900-01-01" max={todayIso} value={form.birthDate} onChange={text('birthDate')} disabled={isSending} />
                        </label>
                      </div>
                      <fieldset className="checkbox-fieldset">
                        <legend>{t.genderLabel}</legend>
                        <div className="checkbox-grid">
                          {t.genderOptions.map((option) => (
                            <label key={option.value} className="checkbox-item">
                              <input
                                type="radio"
                                name="job-gender"
                                checked={form.gender === option.value}
                                onChange={() => setField('gender', option.value as FormState['gender'])}
                                disabled={isSending}
                              />
                              <span>{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <label>
                        {t.tcLabel}
                        <input
                          required
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={11}
                          placeholder={t.tcPlaceholder}
                          value={form.tcNo}
                          onChange={(event) => setField('tcNo', event.target.value.replace(/\D/g, ''))}
                          disabled={isSending}
                        />
                      </label>
                      <div className="wizard-row-grid wizard-row-grid-2">
                        <label>
                          {t.phoneLabel}
                          <input required type="tel" maxLength={40} placeholder={t.phonePlaceholder} value={form.phone} onChange={text('phone')} disabled={isSending} />
                        </label>
                        <label>
                          {t.emailLabel}
                          <input required type="email" maxLength={160} placeholder={t.emailPlaceholder} value={form.email} onChange={text('email')} disabled={isSending} />
                        </label>
                      </div>
                      <fieldset className="checkbox-fieldset">
                        <legend>{t.militaryLabel}</legend>
                        <div className="checkbox-grid">
                          {t.militaryOptions.map((option) => (
                            <label key={option.value} className="checkbox-item">
                              <input
                                type="radio"
                                name="job-military"
                                checked={form.military === option.value}
                                onChange={() => setField('military', option.value as FormState['military'])}
                                disabled={isSending}
                              />
                              <span>{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <label>
                        {t.addressLabel}
                        <textarea required rows={3} maxLength={500} value={form.address} onChange={text('address')} disabled={isSending} />
                      </label>
                    </>
                  )}

                  {/* ===== 2 — Aile Bilgileri ===== */}
                  {step === 1 && (
                    <>
                      <h4 className="wizard-section-title">{t.familyTitle}</h4>
                      <fieldset className="checkbox-fieldset">
                        <legend>{t.maritalLabel}</legend>
                        <div className="checkbox-grid checkbox-grid-3">
                          {t.maritalOptions.map((option) => (
                            <label key={option.value} className="checkbox-item">
                              <input
                                type="radio"
                                name="job-marital"
                                checked={form.marital === option.value}
                                onChange={() => setField('marital', option.value as FormState['marital'])}
                                disabled={isSending}
                              />
                              <span>{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      {FAMILY_KEYS.map((key) => (
                        <div className="wizard-row-group" key={key}>
                          <p className="wizard-row-title">{t.familyRelations[key]}</p>
                          <div className="wizard-row-grid wizard-row-grid-family">
                            <input
                              aria-label={`${t.familyRelations[key]} — ${t.familyNameLabel}`}
                              placeholder={t.familyNameLabel}
                              maxLength={80}
                              value={form.family[key].name}
                              onChange={(e) => setFamily(key, 'name', e.target.value)}
                              disabled={isSending}
                            />
                            <input
                              aria-label={`${t.familyRelations[key]} — ${t.familyAgeLabel}`}
                              placeholder={t.familyAgeLabel}
                              inputMode="numeric"
                              maxLength={3}
                              value={form.family[key].age}
                              onChange={(e) => setFamily(key, 'age', e.target.value.replace(/\D/g, ''))}
                              disabled={isSending}
                            />
                            <input
                              aria-label={`${t.familyRelations[key]} — ${t.familyOccupationLabel}`}
                              placeholder={t.familyOccupationLabel}
                              maxLength={80}
                              value={form.family[key].occupation}
                              onChange={(e) => setFamily(key, 'occupation', e.target.value)}
                              disabled={isSending}
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {/* ===== 3 — Eğitim & Yetkinlik ===== */}
                  {step === 2 && (
                    <>
                      <h4 className="wizard-section-title">{t.educationTitle}</h4>
                      {EDUCATION_KEYS.map((key) => (
                        <div className="wizard-row-group" key={key}>
                          <p className="wizard-row-title">{t.educationLevels[key]}</p>
                          <div className="wizard-row-grid wizard-row-grid-2">
                            <input
                              aria-label={`${t.educationLevels[key]} — ${t.schoolLabel}`}
                              placeholder={t.schoolLabel}
                              maxLength={120}
                              value={form.education[key].school}
                              onChange={(e) => setEducation(key, 'school', e.target.value)}
                              disabled={isSending}
                            />
                            <input
                              aria-label={`${t.educationLevels[key]} — ${t.gradeLabel}`}
                              placeholder={t.gradeLabel}
                              maxLength={80}
                              value={form.education[key].grade}
                              onChange={(e) => setEducation(key, 'grade', e.target.value)}
                              disabled={isSending}
                            />
                          </div>
                        </div>
                      ))}

                      <div className="wizard-row-group">
                        <p className="wizard-row-title">{t.languagesLabel}</p>
                        <div className="wizard-row-grid wizard-row-grid-2">
                          {form.languages.map((value, i) => (
                            <input
                              key={i}
                              aria-label={`${t.languagesLabel} ${i + 1}`}
                              placeholder={`${i + 1}- ${t.languagePlaceholder}`}
                              maxLength={80}
                              value={value}
                              onChange={(e) => setListItem('languages', i, e.target.value)}
                              disabled={isSending}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="wizard-row-group">
                        <p className="wizard-row-title">{t.computerLabel}</p>
                        <div className="wizard-row-grid wizard-row-grid-3">
                          {form.computer.map((value, i) => (
                            <input
                              key={i}
                              aria-label={`${t.computerLabel} ${i + 1}`}
                              placeholder={`${i + 1}- ${t.computerPlaceholder}`}
                              maxLength={80}
                              value={value}
                              onChange={(e) => setListItem('computer', i, e.target.value)}
                              disabled={isSending}
                            />
                          ))}
                        </div>
                      </div>

                      <label>
                        {t.licenseLabel}
                        <input maxLength={120} value={form.license} onChange={text('license')} disabled={isSending} />
                      </label>
                    </>
                  )}

                  {/* ===== 4 — İş Deneyimi & Referanslar ===== */}
                  {step === 3 && (
                    <>
                      <h4 className="wizard-section-title">{t.experienceTitle}</h4>
                      {form.jobs.map((row, i) => (
                        <div className="wizard-row-group" key={i}>
                          <p className="wizard-row-title">
                            {t.experienceRow} {i + 1}
                          </p>
                          <div className="wizard-row-grid wizard-row-grid-job">
                            <input
                              aria-label={`${t.experienceRow} ${i + 1} — ${t.workplaceLabel}`}
                              placeholder={t.workplaceLabel}
                              maxLength={120}
                              value={row.workplace}
                              onChange={(e) => setJob(i, 'workplace', e.target.value)}
                              disabled={isSending}
                            />
                            <input
                              aria-label={`${t.experienceRow} ${i + 1} — ${t.durationLabel}`}
                              placeholder={t.durationLabel}
                              maxLength={40}
                              value={row.duration}
                              onChange={(e) => setJob(i, 'duration', e.target.value)}
                              disabled={isSending}
                            />
                          </div>
                          <textarea
                            aria-label={`${t.experienceRow} ${i + 1} — ${t.leaveReasonLabel}`}
                            placeholder={t.leaveReasonLabel}
                            rows={2}
                            maxLength={300}
                            value={row.reason}
                            onChange={(e) => setJob(i, 'reason', e.target.value)}
                            disabled={isSending}
                          />
                        </div>
                      ))}

                      <h4 className="wizard-section-title">{t.referencesTitle}</h4>
                      {form.references.map((row, i) => (
                        <div className="wizard-row-group" key={i}>
                          <p className="wizard-row-title">
                            {t.referenceRow} {i + 1}
                          </p>
                          <div className="wizard-row-grid wizard-row-grid-job">
                            <input
                              aria-label={`${t.referenceRow} ${i + 1} — ${t.referenceNameLabel}`}
                              placeholder={t.referenceNameLabel}
                              maxLength={120}
                              value={row.name}
                              onChange={(e) => setReference(i, 'name', e.target.value)}
                              disabled={isSending}
                            />
                            <input
                              aria-label={`${t.referenceRow} ${i + 1} — ${t.referencePhoneLabel}`}
                              placeholder={t.referencePhoneLabel}
                              type="tel"
                              maxLength={40}
                              value={row.phone}
                              onChange={(e) => setReference(i, 'phone', e.target.value)}
                              disabled={isSending}
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {/* ===== 5 — Kişisel Bilgiler & Görev ===== */}
                  {step === 4 && (
                    <>
                      <h4 className="wizard-section-title">{t.personalTitle}</h4>
                      <label>
                        {t.healthLabel}
                        <input maxLength={300} value={form.health} onChange={text('health')} disabled={isSending} />
                      </label>
                      <label>
                        {t.travelLabel}
                        <input maxLength={300} value={form.travel} onChange={text('travel')} disabled={isSending} />
                      </label>
                      <label>
                        {t.smokeAlcoholLabel}
                        <input maxLength={300} value={form.smokeAlcohol} onChange={text('smokeAlcohol')} disabled={isSending} />
                      </label>
                      <label>
                        {t.criminalLabel}
                        <input maxLength={300} value={form.criminal} onChange={text('criminal')} disabled={isSending} />
                      </label>
                      <label>
                        {t.hobbiesLabel}
                        <input maxLength={300} value={form.hobbies} onChange={text('hobbies')} disabled={isSending} />
                      </label>

                      <h4 className="wizard-section-title">{t.positionTitle}</h4>
                      <label>
                        {t.positionLabel}
                        <input required maxLength={120} value={form.position} onChange={text('position')} disabled={isSending} />
                      </label>
                      <div className="wizard-row-grid wizard-row-grid-2">
                        <label>
                          {t.requestedSalaryLabel}
                          <input maxLength={60} value={form.requestedSalary} onChange={text('requestedSalary')} disabled={isSending} />
                        </label>
                        <label>
                          {t.lastSalaryLabel}
                          <input maxLength={60} value={form.lastSalary} onChange={text('lastSalary')} disabled={isSending} />
                        </label>
                      </div>
                    </>
                  )}

                  {/* ===== 6 — Gözden Geçir + Beyan ===== */}
                  {step === 5 && payloadPreview && (
                    <>
                      <div className="wizard-review">
                        {reviewRow(t.fullNameLabel, form.fullName.trim())}
                        {reviewRow(t.birthPlaceLabel, form.birthPlace.trim())}
                        {reviewRow(t.birthDateLabel, lang === 'tr' ? form.birthDate.split('-').reverse().join('.') : form.birthDate)}
                        {reviewRow(t.genderLabel, optionLabel(t.genderOptions, form.gender))}
                        {reviewRow(t.tcLabel, form.tcNo)}
                        {reviewRow(t.phoneLabel, form.phone.trim())}
                        {reviewRow(t.emailLabel, form.email.trim())}
                        {reviewRow(t.militaryLabel, optionLabel(t.militaryOptions, form.military))}
                        {reviewRow(t.addressLabel, form.address.trim(), true)}
                        {reviewRow(t.maritalLabel, optionLabel(t.maritalOptions, form.marital))}
                        {payloadPreview.aile.length > 0 &&
                          reviewRow(
                            t.familyTitle,
                            payloadPreview.aile
                              .map((r) => [t.familyRelations[r.iliski], r.ad_soyad, r.yas, r.meslek_okul].filter(Boolean).join(' · '))
                              .join('\n'),
                            true
                          )}
                        {payloadPreview.egitim.length > 0 &&
                          reviewRow(
                            t.educationTitle,
                            payloadPreview.egitim
                              .map((r) => [t.educationLevels[r.seviye], r.okul_bolum, r.mezuniyet].filter(Boolean).join(' · '))
                              .join('\n'),
                            true
                          )}
                        {payloadPreview.yabanci_dil.length > 0 && reviewRow(t.languagesLabel, payloadPreview.yabanci_dil.join('\n'), true)}
                        {payloadPreview.bilgisayar.length > 0 && reviewRow(t.computerLabel, payloadPreview.bilgisayar.join('\n'), true)}
                        {reviewRow(t.licenseLabel, form.license.trim())}
                        {payloadPreview.is_deneyimi.length > 0 &&
                          reviewRow(
                            t.experienceTitle,
                            payloadPreview.is_deneyimi
                              .map((r) => [r.isyeri_gorev, r.sure, r.ayrilis_sebebi].filter(Boolean).join(' · '))
                              .join('\n'),
                            true
                          )}
                        {payloadPreview.referanslar.length > 0 &&
                          reviewRow(
                            t.referencesTitle,
                            payloadPreview.referanslar.map((r) => [r.ad_soyad_isyeri, r.telefon].filter(Boolean).join(' · ')).join('\n'),
                            true
                          )}
                        {reviewRow(t.healthLabel, form.health.trim())}
                        {reviewRow(t.travelLabel, form.travel.trim())}
                        {reviewRow(t.smokeAlcoholLabel, form.smokeAlcohol.trim())}
                        {reviewRow(t.criminalLabel, form.criminal.trim())}
                        {reviewRow(t.hobbiesLabel, form.hobbies.trim())}
                        {reviewRow(t.positionLabel, form.position.trim())}
                        {reviewRow(t.requestedSalaryLabel, form.requestedSalary.trim())}
                        {reviewRow(t.lastSalaryLabel, form.lastSalary.trim())}
                      </div>

                      <div className="wizard-declaration">
                        <h4 className="wizard-section-title">{t.declarationTitle}</h4>
                        <p>{t.declarationText}</p>
                        <label className="checkbox-item">
                          <input
                            type="checkbox"
                            checked={form.declaration}
                            onChange={(e) => {
                              setField('declaration', e.target.checked);
                              if (e.target.checked) setDeclarationError(false);
                            }}
                            disabled={isSending}
                          />
                          <span>{t.declarationCheckbox}</span>
                        </label>
                        {declarationError && (
                          <p className="form-error">
                            <AlertTriangle size={16} /> {t.declarationError}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {stepError && (
                    <p className="form-error">
                      <AlertTriangle size={16} /> {errorMessage}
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
