'use client';

import { useCallback, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { ContactFormWizard } from './contact-form-wizard';
import { FeedbackFormWizard } from './feedback-form-wizard';
import { JobApplicationWizard } from './job-application-wizard';
import { contactFormOptions, type WizardFormKey } from './contact-form-options';
import { WhatsappFloat } from './whatsapp-float';
import styles from './contact-forms.module.css';

const formWizards = { message: ContactFormWizard, feedback: FeedbackFormWizard, application: JobApplicationWizard };

/** Üç form kâğıdı; biri seçilince adım adım form penceresi açılır (aynı anda en çok bir tane). */
export function ContactForms({ lang }: { lang: Lang }) {
  const [openWizard, setOpenWizard] = useState<WizardFormKey | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = contactFormOptions(lang);
  const ActiveWizard = openWizard ? formWizards[openWizard] : null;
  const closeWizard = useCallback(() => {
    setOpenWizard(null);
    requestAnimationFrame(() => (trigger.current ?? list.current?.querySelector('button'))?.focus());
  }, []);

  // Başka sayfadan "?form=message" ile gelindiğinde form doğrudan açılır. `handled`, kapatılan
  // formun yeniden render'da tekrar açılmasını önler (render sırasında koşullu state güncellemesi).
  const formParam = useSearchParams().get('form');
  const [handled, setHandled] = useState<string | null>(null);
  if (formParam && formParam !== handled) {
    setHandled(formParam);
    if (formParam === 'message' || formParam === 'feedback' || formParam === 'application') setOpenWizard(formParam);
  }

  return (
    <>
      <ul ref={list} className={styles.sheets} inert={openWizard !== null || undefined}>
        {options.map(({ key, title, description, icon: Icon }) => (
          <li key={key}>
            <button type="button" aria-haspopup="dialog" onClick={(event) => { trigger.current = event.currentTarget; setOpenWizard(key); }}>
              <Icon aria-hidden="true" />
              <strong>{title}</strong>
              <span>{description}</span>
              <ArrowUpRight aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <WhatsappFloat lang={lang} hidden={openWizard !== null} />
      <WizardModal
        isOpen={openWizard !== null}
        onClose={closeWizard}
        ariaLabel={options.find(({ key }) => key === openWizard)?.title ?? translations[lang].contact.tabForms}
        closeLabel={lang === 'tr' ? 'Kapat' : 'Close'}
        panelClassName={styles.dialog}
        manageFocus
      >
        {ActiveWizard && <ActiveWizard lang={lang} onClose={closeWizard} onNavigateToForm={setOpenWizard} />}
      </WizardModal>
    </>
  );
}
