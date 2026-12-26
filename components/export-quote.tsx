'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { QuoteWizard } from './quote-wizard';

export function ExportQuote({ lang, product }: { lang: Lang; product?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const t = translations[lang];

  return (
    <>
      <button type="button" className="ph-btn ph-btn-gold" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {t.nav.quote} <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <WizardModal isOpen={open} onClose={close} manageFocus closeLabel={lang === 'tr' ? 'Kapat' : 'Close'} ariaLabel={t.quoteWizard.ariaLabel} panelClassName="wizard-panel-compact">
        <QuoteWizard lang={lang} onClose={close} product={product} />
      </WizardModal>
    </>
  );
}
