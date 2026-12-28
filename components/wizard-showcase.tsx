'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactFormOptions, type WizardFormKey } from './contact-form-options';
import styles from './contact-forms.module.css';

/** Her formun kendi gerçek fotoğrafı: başvuruda ekip, geri bildirimde kalite laboratuvarı. */
const photos = {
  application: '/media/hakkimizda/ekip.jpg',
  feedback: '/media/uretim/laboratuvar-4k.webp',
};

export function WizardShowcase({ lang, currentForm, onNavigateToForm }: {
  lang: Lang;
  currentForm: keyof typeof photos;
  onNavigateToForm: (key: WizardFormKey) => void;
}) {
  return (
    <aside className={styles.showcase} data-form={currentForm}>
      <Image className={styles.photo} src={photos[currentForm]} alt="" fill quality={88} sizes="1400px" />
      <Image className={styles.brand} src="/logo.png" width={74} height={69} alt="Unex" />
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
