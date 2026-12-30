import type { CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { contactDirectionsHref } from '@/lib/contact-location';
import { ContactCover } from './contact-cover';
import { ContactForms } from './contact-forms';
import { ContactMapLoader } from './contact-map-loader';
import { Arrive } from './arrive';
import { RollingText } from './rolling-text';
import { TextReveal, Words } from './text-reveal';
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

      <ContactForms
        lang={lang}
        directory={(
          <section className={s.directory} id="contact-directory" aria-labelledby="contact-directory-title">
            <TextReveal eager><h2 id="contact-directory-title"><Words>{t.departmentsTitle}</Words> <em><Words gold from={t.departmentsTitle.split(' ').length}>{t.departmentsTitleEm}</Words></em></h2></TextReveal>
            <Arrive className={s.departments} eager><ul>
              {departmentOrder.map((i) => t.departments[i]).map((department, i) => {
                const { label, email, phone, phoneHref } = department;
                const person = 'person' in department ? department.person : null;
                return (
                <li key={email} style={{ '--i': i } as CSSProperties}>
                  <h3>{label}</h3>
                  <p>
                    <a href={phoneHref}><RollingText value={phone} delay={i * 160} eager /></a>
                    <a href={`mailto:${email}`}>{email}</a>
                  </p>
                  {person && (
                    <>
                      <h4>{person.name}</h4>
                      <p>
                        <a href={person.phoneHref}><RollingText value={person.phone} delay={i * 160 + 160} eager /></a>
                        <a href={`mailto:${person.email}`}>{person.email}</a>
                      </p>
                    </>
                  )}
                </li>
                );
              })}
            </ul></Arrive>
          </section>
        )}
      >
        <section className={s.location} id="contact-location" aria-labelledby="contact-location-title">
          <div className={s.address}>
            <div className={s.card}>
              <TextReveal><h2 id="contact-location-title"><Words>{t.visitTitle}</Words> <em><Words gold from={t.visitTitle.split(' ').length}>{t.visitTitleEm}</Words></em></h2></TextReveal>
              <address>{t.address}</address>
              <p><b>{footer.hours}</b><span>{footer.weekdays}</span><span>{footer.weekdayHours}</span><span>{footer.sunday}</span></p>
              <a href={contactDirectionsHref} target="_blank" rel="noopener noreferrer" className={s.directions}>
                {lang === 'tr' ? 'Yol tarifi alın' : 'Get directions'} <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ContactMapLoader />
        </section>

        <section className={s.company} aria-labelledby="contact-company-title">
          <TextReveal><h2 id="contact-company-title"><Words>{t.legalTitle}</Words> <em><Words gold from={t.legalTitle.split(' ').length}>{t.legalTitleEm}</Words></em></h2></TextReveal>
          <Arrive className={s.legal}><dl>{company.map(([name, value], i) => <div key={name} style={{ '--i': i } as CSSProperties}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></Arrive>
        </section>
      </ContactForms>
    </main>
  );
}
