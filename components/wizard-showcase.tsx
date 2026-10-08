'use client';

import Image from 'next/image';
import { Send, MessageSquareWarning, Briefcase, type LucideIcon } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';

export type WizardFormKey = 'message' | 'feedback' | 'application';

type WizardShowcaseProps = {
  lang: Lang;
  /** 0 tabanlı mevcut adım. */
  step: number;
  totalSteps: number;
  /** Bu vitrini hangi form gösteriyor — kendi kısayol linkini listede
   *  göstermemek için kullanılır. */
  currentForm: WizardFormKey;
  onNavigateToForm: (key: WizardFormKey) => void;
};

const FORM_ICONS: Record<WizardFormKey, LucideIcon> = {
  message: Send,
  feedback: MessageSquareWarning,
  application: Briefcase,
};

/** Üç wizard formunun (Mesaj Gönder / Geri Bildirim Formu / İş Müracaat
 *  Formu) ortak sol vitrin paneli: marka + adım sayacı + döngüsel değerler
 *  metni + diğer iki forma kısayol + alt marka ibaresi. Tek yerden
 *  yönetildiği için (ör. logo boyutu) görsel tutarlılık her üç formda
 *  otomatik olarak aynı kalır. */
export function WizardShowcase({ lang, step, totalSteps, currentForm, onNavigateToForm }: WizardShowcaseProps) {
  const w = translations[lang].contactWizard;
  const c = translations[lang].contact;
  const showcaseValues = translations[lang].home.together.values;
  const showcaseText = showcaseValues[step % showcaseValues.length];

  const otherForms: { key: WizardFormKey; label: string }[] = (
    [
      { key: 'message', label: c.navMessage },
      { key: 'feedback', label: c.navFeedback },
      { key: 'application', label: c.navApplication },
    ] as const
  ).filter((f) => f.key !== currentForm);

  return (
    <div className="wizard-showcase">
      <div className="wizard-showcase-brand">
        <Image src="/logo.png" alt="Unex Gıda" width={34} height={34} />
        <span>UNEX GIDA</span>
      </div>
      {/* Tek ekranlı formda (İş Müracaat) "01 / 01" sayacı anlamsız; gizlenir. */}
      {totalSteps > 1 && (
        <div className="wizard-showcase-top">
          <span className="wizard-showcase-step">{String(step + 1).padStart(2, '0')}</span>
          <span className="wizard-showcase-total">/ {String(totalSteps).padStart(2, '0')}</span>
        </div>
      )}
      <div className="wizard-showcase-body">
        <p className="wizard-showcase-eyebrow">{w.showcaseEyebrow}</p>
        <p className="wizard-showcase-text">{showcaseText}</p>
      </div>

      <div className="wizard-showcase-links">
        <p className="wizard-showcase-links-title">{w.otherFormsTitle}</p>
        {otherForms.map((f) => {
          const Icon = FORM_ICONS[f.key];
          return (
            <button key={f.key} type="button" className="wizard-showcase-link" onClick={() => onNavigateToForm(f.key)}>
              <Icon size={16} />
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="wizard-showcase-mark">{translations[lang].footer.mark}</p>
    </div>
  );
}