'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Landmark, Receipt, ShieldCheck } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { ContactForm } from './contact-form';
import { ContactDepartments } from './contact-departments';

type TabKey = 'info' | 'legal' | 'forms';

/** İletişim sayfasını Kumport'un sekmeli iletişim sayfasından esinlenerek
 *  (ama kendi navy/gold, clip-path köşe kesikli tema dilimizle) üç mantıksal
 *  gruba ayırıyor:
 *  - İletişim Bilgileri: bize nasıl ulaşacağınız (adres/telefon/e-posta) +
 *    departman kartları — Kumport'taki "Müşteri Hizmetleri/Ardiye/Çözüm
 *    Masası" ikon-kart satırının karşılığı.
 *  - Ticari Bilgiler: vergi dairesi/no, KEP — Kumport'taki ikonlu kurumsal
 *    bilgi kartlarının karşılığı.
 *  - İletişim Formları: gerçekten doldurulup gönderilecek formlar (şimdilik
 *    mevcut "Mesaj Gönder" formu; Faz 43'te Geri Bildirim + Numune Talep
 *    formları eklenecek). Form burada duruyor çünkü "form" olan her şey bu
 *    sekmeye ait — İletişim Bilgileri sekmesi sadece bilgi/irtibat noktaları
 *    için. */
export function ContactTabs({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].contact;
  const [active, setActive] = useState<TabKey>('info');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'info', label: t.tabInfo },
    { key: 'legal', label: t.tabLegal },
    { key: 'forms', label: t.tabForms },
  ];

  return (
    <div className="contact-tabs">
      <div className="container">
        <div className="contact-tabs-bar" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active === tab.key}
              className={`contact-tab${active === tab.key ? ' active' : ''}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== İletişim Bilgileri ===== */}
      <div className="contact-tab-panel" hidden={active !== 'info'}>
        <div className="container">
          <Reveal direction="left">
            <div className="contact-details">
              <p className="eyebrow">{t.detailsEyebrow}</p>
              <h2>
                {t.detailsTitle}
                <br />
                <em>{t.detailsTitleEm}</em>
              </h2>

              <div className="contact-item">
                <MapPin size={20} />
                <div>
                  <strong>{t.addressLabel}</strong>
                  <p>{t.address}</p>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={20} />
                <div>
                  <strong>{t.phoneLabel}</strong>
                  <p>
                    {t.phone}
                    <br />
                    {t.fax}
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <Mail size={20} />
                <div>
                  <strong>{t.emailLabel}</strong>
                  <p>{t.email}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="container">
          <Reveal delay={0.1}>
            <ContactDepartments lang={lang} />
          </Reveal>
        </div>
      </div>

      {/* ===== Ticari Bilgiler ===== */}
      <div className="contact-tab-panel" hidden={active !== 'legal'}>
        <div className="container">
          <p className="eyebrow">{t.legalEyebrow}</p>
          <h3>
            {t.legalTitle}
            <br />
            <em>{t.legalTitleEm}</em>
          </h3>
          <div className="legal-grid">
            <div className="legal-item">
              <span className="legal-icon">
                <Landmark size={20} />
              </span>
              <span className="legal-label">{t.legalTaxOfficeLabel}</span>
              <strong>{t.legalTaxOffice}</strong>
            </div>
            <div className="legal-item">
              <span className="legal-icon">
                <Receipt size={20} />
              </span>
              <span className="legal-label">{t.legalTaxNumberLabel}</span>
              <strong>{t.legalTaxNumber}</strong>
            </div>
            <div className="legal-item">
              <span className="legal-icon">
                <ShieldCheck size={20} />
              </span>
              <span className="legal-label">{t.legalKepLabel}</span>
              <strong>{t.legalKep}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ===== İletişim Formları ===== */}
      <div className="contact-tab-panel" hidden={active !== 'forms'}>
        <div className="container">
          <p className="eyebrow">{t.formsEyebrow}</p>
          <h3>
            {t.formsTitle}
            <br />
            <em>{t.formsTitleEm}</em>
          </h3>
          <div className="forms-grid">
            <ContactForm lang={lang} />
          </div>
          <p className="forms-coming-soon">{t.formsComingSoon}</p>
        </div>
      </div>
    </div>
  );
}