'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions, type WizardFormKey } from './contact-form-options';
import styles from './contact-forms.module.css';

export function WizardShowcase({ lang, currentForm, onNavigateToForm }: {
  lang: Lang;
  currentForm: WizardFormKey;
  onNavigateToForm: (key: WizardFormKey) => void;
}) {
  return (
    <aside className={styles.showcase}>
      <Image className={styles.facility} src="/media/formlar/tesis-1920.webp" alt="" fill sizes="360px" />
      <div className={styles.brand}>
        <Image src="/logo.png" width={36} height={36} alt="" />
        <span>UNEX GIDA</span>
      </div>
      <div className={styles.switches}>
        <p>{translations[lang].contactWizard.otherFormsTitle}</p>
        {contactFormOptions(lang).filter((form) => form.key !== currentForm).map(({ key, title, icon: Icon }) => (
          <button key={key} type="button" onClick={() => onNavigateToForm(key)}>
            <Icon size={16} aria-hidden="true" />
            {title}
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
    </aside>
  );
}
