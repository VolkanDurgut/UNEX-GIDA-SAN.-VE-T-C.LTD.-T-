'use client';

import { useState, type ReactNode } from 'react';
import { Building2, MapPin, Phone, Printer, Landmark, Receipt, ShieldCheck, Send, MessageSquareWarning, PackageSearch } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { WizardModal } from './wizard-modal';
import { ContactFormWizard } from './contact-form-wizard';
import { FeedbackForm } from './feedback-form';
import { SampleForm } from './sample-form';
import { ContactDepartments } from './contact-departments';

type TabKey = 'info' | 'legal' | 'forms';
type FormKey = 'message' | 'feedback' | 'sample';

/** İletişim sayfasını Kumport'un sekmeli iletişim sayfasından esinlenerek
 *  (ama kendi navy/gold, clip-path köşe kesikli tema dilimizle) üç mantıksal
 *  gruba ayırıyor:
 *  - İletişim Bilgileri: bize nasıl ulaşacağınız (adres/telefon/e-posta) +
 *    departman kartları.
 *  - Ticari Bilgiler: vergi dairesi/no, KEP.
 *  - İletişim Formları: Kumport'un ikon-buton alt navigasyonundan esinlenen
 *    bir seçici ile Mesaj Gönder / Geri Bildirim Formu / (yakında) Numune
 *    Talep Formu arasında geçiş yapılır. */
export function ContactTabs({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].contact;
  const [active, setActive] = useState<TabKey>('info');
  const [activeForm, setActiveForm] = useState<FormKey>('feedback');
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'info', label: t.tabInfo },
    { key: 'legal', label: t.tabLegal },
    { key: 'forms', label: t.tabForms },
  ];

  const formsNav: { key: FormKey; label: string; icon: ReactNode; disabled?: boolean }[] = [
    { key: 'message', label: t.navMessage, icon: <Send size={20} /> },
    { key: 'feedback', label: t.navFeedback, icon: <MessageSquareWarning size={20} /> },
    { key: 'sample', label: t.navSample, icon: <PackageSearch size={20} /> },
  ];

  return (
    <div className="contact-tabs">
      {/* Wizard modal açıkken arkadaki sekme içeriği (görünmeyen ama DOM'da
          hâlâ duran Geri Bildirim/Numune Talep formları dahil) klavye ile
          erişilebilir kalmasın diye inert yapılıyor — modal kapalıyken
          normal şekilde etkileşimli. */}
      <div inert={isWizardOpen || undefined}>
      {/* ===== Firma Bilgileri şeridi =====
          Kumport'ta olduğu gibi hangi sekme seçili olursa olsun her zaman
          görünen, sekmelerden bağımsız bir şerit: Firma Ünvanı / Adres /
          Bizi Arayın / Fax Numarası. Sekme çubuğuyla aynı .container
          genişliğini kullandığı için ikisi de sayfada birebir hizalı durur. */}
      <div className="container">
        <Reveal>
          <div className="legal-row company-bar">
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <Building2 size={20} />
              </span>
              <span className="legal-row-label">{t.companyNameLabel}</span>
              <span className="legal-row-value">{t.companyName}</span>
            </div>
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <MapPin size={20} />
              </span>
              <span className="legal-row-label">{t.companyAddressLabel}</span>
              <span className="legal-row-value">{t.address}</span>
            </div>
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <Phone size={20} />
              </span>
              <span className="legal-row-label">{t.phoneLabel}</span>
              <span className="legal-row-value">{t.companyPhoneValue}</span>
            </div>
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <Printer size={20} />
              </span>
              <span className="legal-row-label">{t.companyFaxLabel}</span>
              <span className="legal-row-value">{t.companyFaxValue}</span>
            </div>
          </div>
        </Reveal>
      </div>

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

      {/* ===== İletişim Bilgileri =====
          Firma düzeyindeki iletişim bilgileri artık yukarıdaki şeritte
          olduğu için bu sekme yalnızca departman e-postalarına ayrılmıştır
          — Kumport'taki "Departman Mail Adresleri" gradyan başlığıyla
          birebir aynı. */}
      <div className="contact-tab-panel" hidden={active !== 'info'}>
        <div className="container">
          <Reveal delay={0.1}>
            <div>
              <p className="gradient-title-bar">{t.departmentsBarTitle}</p>
              <ContactDepartments lang={lang} />
            </div>
          </Reveal>
        </div>
      </div>

      {/* ===== Ticari Bilgiler ===== */}
      <div className="contact-tab-panel" hidden={active !== 'legal'}>
        <div className="container">
          <div className="legal-row">
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <Landmark size={20} />
              </span>
              <span className="legal-row-label">{t.legalTaxOfficeLabel}</span>
              <span className="legal-row-value">{t.legalTaxOffice}</span>
            </div>
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <Receipt size={20} />
              </span>
              <span className="legal-row-label">{t.legalTaxNumberLabel}</span>
              <span className="legal-row-value">{t.legalTaxNumber}</span>
            </div>
            <div className="legal-row-item">
              <span className="legal-row-icon">
                <ShieldCheck size={20} />
              </span>
              <span className="legal-row-label">{t.legalKepLabel}</span>
              <span className="legal-row-value">{t.legalKep}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== İletişim Formları =====
          Kumport'un ikon-buton alt navigasyonundan esinlenilmiştir: hangi
          formun doldurulacağı bir ikon+etiket satırından seçilir, altında
          sadece seçili formun içeriği görünür: Mesaj Gönder / Geri Bildirim
          Formu / Numune Talep Formu. */}
      <div className="contact-tab-panel" hidden={active !== 'forms'}>
        <div className="container">
          <div className="forms-nav">
            {formsNav.map((item) => {
              const isMessage = item.key === 'message';
              const isActive = isMessage ? isWizardOpen : activeForm === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`forms-nav-item${isActive ? ' active' : ''}${item.disabled ? ' disabled' : ''}`}
                  onClick={() => {
                    if (item.disabled) return;
                    if (isMessage) {
                      setIsWizardOpen(true);
                      return;
                    }
                    setActiveForm(item.key);
                  }}
                  disabled={item.disabled}
                  aria-current={isActive}
                >
                  <span className="forms-nav-icon">{item.icon}</span>
                  <span className="forms-nav-label">{item.label}</span>
                  {item.disabled && <span className="forms-nav-badge">{t.navComingSoon}</span>}
                </button>
              );
            })}
          </div>

          <div className="forms-grid">
            {activeForm === 'feedback' && <FeedbackForm lang={lang} />}
            {activeForm === 'sample' && <SampleForm lang={lang} />}
          </div>
        </div>
      </div>
      </div>

      {/* ===== Mesaj Gönder — wizard modal =====
          Diğer iki formdan farklı olarak sayfa içinde değil, temaya uygun
          adım adım bir modal içinde açılır. Sekme panellerinin "hidden"
          özniteliğinden etkilenmemesi için contact-tabs kökünün en dışına,
          tüm panellerin dışına yerleştirildi. */}
      <WizardModal isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} ariaLabel={t.navMessage}>
        <ContactFormWizard
          lang={lang}
          onClose={() => setIsWizardOpen(false)}
          onNavigateToForm={(key) => {
            setActive('forms');
            setActiveForm(key);
            setIsWizardOpen(false);
          }}
        />
      </WizardModal>
    </div>
  );
}