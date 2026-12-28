'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { translations, type Lang } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { FeedbackFormWizard } from './feedback-form-wizard';
import { JobApplicationWizard } from './job-application-wizard';
import { contactFormOptions, type WizardFormKey } from './contact-form-options';
import { CareerArea } from './career-area';
import { ContactMessage, focusMessage } from './contact-message';
import { WhatsappFloat } from './whatsapp-float';
import styles from './contact-forms.module.css';

const formWizards = { feedback: FeedbackFormWizard, application: JobApplicationWizard };

/** Başka sayfadan "?form=message" ile gelindiğinde form doğrudan açılır. */
function FormFromLink({ onOpen }: { onOpen: (key: WizardFormKey) => void }) {
  const form = useSearchParams().get('form');
  useEffect(() => {
    if (form === 'message' || form === 'feedback' || form === 'application') onOpen(form);
  }, [form, onOpen]);
  return null;
}

/**
 * İletişim sayfasının formları: departmanların (`directory`) yanında mesaj formu, araya giren bölümler
 * (`children`) ve sayfanın sonunda Unex'te Kariyer alanı. Geri bildirim ve başvuru pencerede açılır.
 */
export function ContactForms({ lang, directory, children }: { lang: Lang; directory: ReactNode; children: ReactNode }) {
  const [openWizard, setOpenWizard] = useState<keyof typeof formWizards | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = translations[lang].contact;
  const options = contactFormOptions(lang);
  const ActiveWizard = openWizard ? formWizards[openWizard] : null;
  const open = useCallback((key: WizardFormKey, button?: HTMLButtonElement) => {
    if (key === 'message') {
      setOpenWizard(null);
      requestAnimationFrame(() => focusMessage());
      return;
    }
    trigger.current = button ?? null;
    setOpenWizard(key);
  }, []);
  const closeWizard = useCallback(() => {
    setOpenWizard(null);
    requestAnimationFrame(() => trigger.current?.focus());
  }, []);

  return (
    <>
      <ContactMessage lang={lang} inert={openWizard !== null} onFeedback={(button) => open('feedback', button)}>{directory}</ContactMessage>
      {children}
      <CareerArea lang={lang} inert={openWizard !== null} onApply={(button) => open('application', button)} />

      <Suspense fallback={null}><FormFromLink onOpen={open} /></Suspense>
      <WhatsappFloat lang={lang} hidden={openWizard !== null} />
      <WizardModal
        isOpen={openWizard !== null}
        onClose={closeWizard}
        ariaLabel={options.find(({ key }) => key === openWizard)?.title ?? t.tabForms}
        closeLabel={lang === 'tr' ? 'Kapat' : 'Close'}
        panelClassName={styles.dialog}
        manageFocus
      >
        {ActiveWizard && <ActiveWizard lang={lang} onClose={closeWizard} onNavigateToForm={open} />}
      </WizardModal>
    </>
  );
}
