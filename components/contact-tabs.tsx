'use client';

import { useState, type ReactNode } from 'react';
import { translations, type Lang } from '@/lib/translations';

type TabKey = 'info' | 'legal' | 'forms';

/** İletişim sayfasını Kumport'un sekmeli iletişim sayfasından esinlenerek
 *  (ama kendi navy/gold, clip-path köşe kesikli tema dilimizle) üç sekmeye
 *  bölüyor: İletişim Bilgileri (mevcut form+detaylar+departmanlar, dışarıdan
 *  infoPanel olarak geliyor), Ticari Bilgiler (vergi dairesi/no, KEP) ve
 *  İletişim Formları (Faz 43'te Geri Bildirim + Numune Talep formlarıyla
 *  dolacak, şimdilik "yakında" mesajı gösteriyor). */
export function ContactTabs({ lang = 'tr', infoPanel }: { lang?: Lang; infoPanel: ReactNode }) {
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

      <div className="contact-tab-panel" hidden={active !== 'info'}>
        {infoPanel}
      </div>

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
              <span className="legal-label">{t.legalTaxOfficeLabel}</span>
              <strong>{t.legalTaxOffice}</strong>
            </div>
            <div className="legal-item">
              <span className="legal-label">{t.legalTaxNumberLabel}</span>
              <strong>{t.legalTaxNumber}</strong>
            </div>
            <div className="legal-item">
              <span className="legal-label">{t.legalKepLabel}</span>
              <strong>{t.legalKep}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-tab-panel" hidden={active !== 'forms'}>
        <div className="container">
          <p className="eyebrow">{t.formsEyebrow}</p>
          <h3>
            {t.formsTitle}
            <br />
            <em>{t.formsTitleEm}</em>
          </h3>
          <p className="forms-coming-soon">{t.formsComingSoon}</p>
        </div>
      </div>
    </div>
  );
}