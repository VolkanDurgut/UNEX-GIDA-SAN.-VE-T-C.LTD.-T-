'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { meetingHref } from '@/lib/premium-content';
import { translations, type Lang } from '@/lib/translations';
import { QuoteWizard } from './quote-wizard';
import { WizardModal } from './wizard-modal';
import styles from './home-closing.module.css';

const copy = {
  tr: {
    title: 'Bize ulaşın.',
    directions: 'Yol tarifi al',
    form: 'İletişim formu',
    photo: 'UNEX GIDA üretim tesisinin havadan görünümü',
    location: 'Süleymanpaşa, Tekirdağ',
    meetings: 'Görüşme planla',
  },
  en: {
    title: 'Get in touch.',
    directions: 'Get directions',
    form: 'Contact form',
    photo: 'Aerial view of the UNEX GIDA production facility',
    location: 'Süleymanpaşa, Tekirdağ, Türkiye',
    meetings: 'Schedule a meeting',
  },
} as const;

// The verified facility coordinates are also used by the existing ContactMap.
const directionsHref = 'https://www.google.com/maps/dir/?api=1&destination=40.99747697135207%2C27.49702517607595';

export function HomeContact({ lang }: { lang: Lang }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);
  useEffect(() => {
    if (!quoteOpen) return;
    const trigger = triggerRef.current;
    const panel = () => document.querySelector<HTMLElement>('.home-contact-quote');
    const focusable = () => Array.from(panel()?.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, textarea, [tabindex]',
    ) ?? []).filter((element) =>
      element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0,
    );
    const frame = requestAnimationFrame(() => focusable()[0]?.focus());
    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const elements = focusable();
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!panel()?.contains(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', keepFocus);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', keepFocus);
      trigger?.focus();
    };
  }, [quoteOpen]);
  const { contact, nav, quoteWizard } = translations[lang];
  const t = copy[lang];
  const contactHref = lang === 'en' ? '/en/contact?form=message' : '/iletisim?form=message';

  return (
    <section className={styles.contact} id="home-contact" aria-labelledby="home-contact-heading">
      <div className={styles.contactInner}>
        <div className={styles.details}>
          <p className={styles.eyebrow}>{nav.contact}</p>
          <h2 id="home-contact-heading">{t.title}</h2>
          <address className={styles.address}>
            <p><MapPin aria-hidden="true" size={19} /><span>{contact.address}</span></p>
            <a href={`tel:${contact.companyPhoneValue.replace(/[^+\d]/g, '')}`}>
              <Phone aria-hidden="true" size={19} />{contact.companyPhoneValue}
            </a>
            <a href={`mailto:${contact.email}`}><Mail aria-hidden="true" size={19} />{contact.email}</a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" size={19} />{contact.whatsappLabel}<ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </address>
          <div className={styles.actions}>
            <button type="button" ref={triggerRef} aria-haspopup="dialog" onClick={() => setQuoteOpen(true)}>
              {nav.quote}<ArrowRight aria-hidden="true" size={18} />
            </button>
            <Link href={contactHref}>{t.form}<ArrowUpRight aria-hidden="true" size={16} /></Link>
            <Link href={meetingHref(lang)}>{t.meetings}<ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
        <figure className={styles.facility}>
          <Image src="/media/dji0077-1920.webp" alt={t.photo} fill sizes="(max-width: 760px) 90vw, (max-width: 1380px) 50vw, 680px" />
          <figcaption>
            <span>{t.location}</span>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer">
              {t.directions}<ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </figcaption>
        </figure>
      </div>
      <WizardModal isOpen={quoteOpen} onClose={closeQuote} ariaLabel={quoteWizard.ariaLabel} panelClassName="wizard-panel-compact home-contact-quote">
        <QuoteWizard lang={lang} onClose={closeQuote} />
      </WizardModal>
    </section>
  );
}
