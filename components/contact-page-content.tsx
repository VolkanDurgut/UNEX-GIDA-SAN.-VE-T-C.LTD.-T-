import { Suspense } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactDirectionsHref } from '@/lib/contact-location';
import { ContactCover } from './contact-cover';
import { ContactForms } from './contact-forms';
import { ContactMapLoader } from './contact-map-loader';
import { Reveal } from './motion-primitives';
import s from './contact-page.module.css';

// `translations.contact.departments` içindeki sıraları: önce alıcıların aradığı İhracat ve Genel Bilgi.
const departmentOrder = [1, 3, 2, 0];
const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export function ContactPageContent({ lang }: { lang: Lang }) {
  const t = translations[lang].contact;
  const footer = translations[lang].footer;
  const company = [
    [t.companyNameLabel, t.companyName],
    [t.legalTaxOfficeLabel, t.legalTaxOffice],
    [t.legalTaxNumberLabel, t.legalTaxNumber],
    [t.legalKepLabel, t.legalKep],
    [t.phoneLabel, <a key="tel" href={telHref(t.companyPhoneValue)}>{t.companyPhoneValue}</a>],
    [t.companyFaxLabel, t.companyFaxValue],
  ] as const;

  return (
    <main className={s.page}>
      <ContactCover>
        <h1 className="ph-hero-title">{t.title} <em>{t.titleEm}</em></h1>
        <p>{t.text}</p>
        <a href="#contact-directory" className="ph-btn">{t.tabInfo} <ArrowDown size={18} aria-hidden="true" /></a>
      </ContactCover>

      <section className={s.directory} id="contact-directory" aria-labelledby="contact-directory-title">
        <Reveal><h2 id="contact-directory-title">{t.departmentsTitle} <em>{t.departmentsTitleEm}</em></h2></Reveal>
        <ul>
          {departmentOrder.map((i) => t.departments[i]).map(({ label, email, phone, phoneHref }) => (
            <li key={email}>
              <h3><span>{label}</span></h3>
              <p>
                <a href={phoneHref}>{phone}</a>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.forms} aria-labelledby="contact-forms-title">
        <Reveal><h2 id="contact-forms-title">{t.detailsTitle} <em>{t.detailsTitleEm}</em></h2></Reveal>
        <Suspense fallback={null}><ContactForms lang={lang} /></Suspense>
      </section>

      <section className={s.location} id="contact-location" aria-labelledby="contact-location-title">
        <div className={s.address}>
          <Reveal>
            <h2 id="contact-location-title">{t.visitTitle} <em>{t.visitTitleEm}</em></h2>
            <address>{t.address}</address>
            <p><b>{footer.hours}</b><span>{footer.weekdays}</span><span>{footer.weekdayHours}</span><span>{footer.sunday}</span></p>
            <a href={contactDirectionsHref} target="_blank" rel="noopener noreferrer" className={s.directions}>
              {lang === 'tr' ? 'Yol tarifi alın' : 'Get directions'} <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <ContactMapLoader />
      </section>

      <section className={s.company} aria-labelledby="contact-company-title">
        <Reveal><h2 id="contact-company-title">{t.legalTitle} <em>{t.legalTitleEm}</em></h2></Reveal>
        <dl>{company.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      </section>
    </main>
  );
}
