'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { ContactFormWizard } from './contact-form-wizard';
import { FeedbackFormWizard } from './feedback-form-wizard';
import { JobApplicationWizard } from './job-application-wizard';
import { contactFormOptions, type WizardFormKey } from './contact-form-options';
import { CareerArea } from './career-area';
import { Reveal } from './motion-primitives';
import { WhatsappFloat } from './whatsapp-float';
import styles from './contact-forms.module.css';

const formWizards = { message: ContactFormWizard, feedback: FeedbackFormWizard, application: JobApplicationWizard };

/** Başka sayfadan "?form=message" ile gelindiğinde form doğrudan açılır. */
function FormFromLink({ onOpen }: { onOpen: (key: WizardFormKey) => void }) {
  const form = useSearchParams().get('form');
  useEffect(() => {
    if (form === 'message' || form === 'feedback' || form === 'application') onOpen(form);
  }, [form, onOpen]);
  return null;
}

/**
 * İletişim sayfasının formları: iki form kâğıdı, araya giren bölümler (`children`) ve sayfanın
 * sonunda Unex'te Kariyer alanı. Aynı anda en çok bir form penceresi açılır.
 */
export function ContactForms({ lang, children }: { lang: Lang; children: ReactNode }) {
  const [openWizard, setOpenWizard] = useState<WizardFormKey | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = translations[lang].contact;
  const options = contactFormOptions(lang);
  const ActiveWizard = openWizard ? formWizards[openWizard] : null;
  const open = useCallback((key: WizardFormKey, button?: HTMLButtonElement) => {
    trigger.current = button ?? null;
    setOpenWizard(key);
  }, []);
  const closeWizard = useCallback(() => {
    setOpenWizard(null);
    requestAnimationFrame(() => (trigger.current ?? list.current?.querySelector('button'))?.focus());
  }, []);

  return (
    <>
      <section className={styles.forms} aria-labelledby="contact-forms-title">
        <Reveal><h2 id="contact-forms-title">{t.detailsTitle} <em>{t.detailsTitleEm}</em></h2></Reveal>
        <ul ref={list} className={styles.sheets} inert={openWizard !== null || undefined}>
          {options.filter(({ key }) => key !== 'application').map(({ key, title, description, icon: Icon }) => (
            <li key={key}>
              <button type="button" aria-haspopup="dialog" onClick={(event) => open(key, event.currentTarget)}>
                <Icon aria-hidden="true" />
                <strong>{title}</strong>
                <span>{description}</span>
                <ArrowUpRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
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
        {ActiveWizard && <ActiveWizard lang={lang} onClose={closeWizard} onNavigateToForm={setOpenWizard} />}
      </WizardModal>
    </>
  );
}
