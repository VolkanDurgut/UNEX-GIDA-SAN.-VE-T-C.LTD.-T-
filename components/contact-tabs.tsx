'use client';

import { useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { Building2, MapPin, Phone, Printer, Landmark, Receipt, ShieldCheck, Send, MessageSquareWarning, Briefcase } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import { WizardModal } from './wizard-modal';
import { ContactFormWizard } from './contact-form-wizard';
import { FeedbackFormWizard } from './feedback-form-wizard';
import { JobApplicationWizard } from './job-application-wizard';
import type { WizardFormKey } from './wizard-showcase';
import { ContactDepartments } from './contact-departments';
import { WhatsappFloat } from './whatsapp-float';

type TabKey = 'info' | 'legal' | 'forms';

/** İletişim sayfasını Kumport'un sekmeli iletişim sayfasından esinlenerek
 *  (ama kendi navy/gold, clip-path köşe kesikli tema dilimizle) üç mantıksal
 *  gruba ayırıyor:
 *  - İletişim Bilgileri: bize nasıl ulaşacağınız (adres/telefon/e-posta) +
 *    departman kartları.
 *  - Ticari Bilgiler: vergi dairesi/no, KEP.
 *  - İletişim Formları: Kumport'un ikon-buton alt navigasyonundan esinlenen
 *    bir seçici ile Mesaj Gönder / Geri Bildirim Formu / İş Müracaat
 *    Formu'ndan biri açılır — üçü de temaya uygun, adım adım wizard modal
 *    içinde, ortak WizardShowcase vitrinini paylaşır. */
export function ContactTabs({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].contact;
  const [active, setActive] = useState<TabKey>('info');
  // Üç formdan en fazla biri aynı anda açık olabilir: null = hiçbiri açık değil.
  const [openWizard, setOpenWizard] = useState<WizardFormKey | null>(null);
  const searchParams = useSearchParams();
  // "?form=message" ile hangi değere kadar uygulandığını takip eder — aynı
  // parametre için tekrar tekrar wizard açmaz (ör. kullanıcı wizard'ı
  // kapattıktan sonra sayfa yeniden render olduğunda).
  const [handledFormParam, setHandledFormParam] = useState<string | null>(null);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'info', label: t.tabInfo },
    { key: 'legal', label: t.tabLegal },
    { key: 'forms', label: t.tabForms },
  ];

  const formsNav: { key: WizardFormKey; label: string; icon: ReactNode }[] = [
    { key: 'message', label: t.navMessage, icon: <Send size={20} /> },
    { key: 'feedback', label: t.navFeedback, icon: <MessageSquareWarning size={20} /> },
    { key: 'application', label: t.navApplication, icon: <Briefcase size={20} /> },
  ];

  const closeWizard = () => setOpenWizard(null);
  // Vitrindeki "Başka bir konu mu?" linkinden gelen geçiş: mevcut wizard
  // kapanıp hedef form doğrudan açılır (sekmeye dönmeye gerek kalmadan).
  const navigateToForm = (key: WizardFormKey) => setOpenWizard(key);

  // Başka bir sayfadan "?form=message" gibi bir sorgu parametresiyle
  // gelindiyse (ör. ürün detayındaki "Sipariş hakkında konuşalım" butonu)
  // ilgili wizard'ı sayfaya iniş anında doğrudan aç — kullanıcı önce
  // "İletişim Formları" sekmesini bulup sonra doğru butona tıklamak
  // zorunda kalmasın. Next.js'in useSearchParams'ı hem ilk yüklemede hem
  // de <Link> ile yapılan istemci-taraflı geçişlerde her zaman güncel
  // değeri verir (window.location.search'ün aksine, o geçiş anında henüz
  // güncellenmemiş olabiliyor). Render sırasında koşullu state güncellemesi
  // React'in resmi "effect yerine render'da state ayarlama" deseni —
  // effect içinde senkron setState çağırmadığından
  // react-hooks/set-state-in-effect kuralını ihlal etmez.
  const formParam = searchParams.get('form');
  if (formParam && formParam !== handledFormParam) {
    setHandledFormParam(formParam);
    if (formParam === 'message' || formParam === 'feedback' || formParam === 'application') {
      setActive('forms');
      setOpenWizard(formParam);
    }
  }

  return (
    <div className="contact-tabs">
      {/* Herhangi bir wizard modal açıkken arkadaki sekme içeriği klavye ile
          erişilebilir kalmasın diye inert yapılıyor — hiçbiri açık değilken
          normal şekilde etkileşimli. */}
      <div inert={openWizard !== null || undefined}>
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
          formun doldurulacağı bir ikon+etiket satırından seçilir — üçü de
          temaya uygun, adım adım bir wizard modal açar (aşağıda). */}
      <div className="contact-tab-panel" hidden={active !== 'forms'}>
        <div className="container">
          <div className="forms-nav">
            {formsNav.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`forms-nav-item${openWizard === item.key ? ' active' : ''}`}
                onClick={() => setOpenWizard(item.key)}
                aria-current={openWizard === item.key}
              >
                <span className="forms-nav-icon">{item.icon}</span>
                <span className="forms-nav-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== WhatsApp Destek Hattı — sağ alt köşe popup =====
          Firma Bilgileri şeridindeki statik satır yerine (kullanıcı
          isteği, 02.10.2026): sayfanın sağ alt köşesinde her zaman görünen,
          üzerine gelindiğinde/odaklanıldığında etiketini açan bir balon
          butonu. inert wrapper'ın İÇİNDE durduğu için bir wizard modal
          açıldığında diğer sayfa içeriğiyle birlikte otomatik olarak
          erişilemez hale gelir (openWizard !== null → hidden). */}
      <WhatsappFloat lang={lang} hidden={openWizard !== null} />
      </div>

      {/* ===== Wizard modallar =====
          Sekme panellerinin "hidden" özniteliğinden etkilenmemesi için
          contact-tabs kökünün en dışına, tüm panellerin dışına
          yerleştirildi. Aynı anda en fazla biri açık olur (openWizard). */}
      <WizardModal isOpen={openWizard === 'message'} onClose={closeWizard} ariaLabel={t.navMessage}>
        <ContactFormWizard lang={lang} onClose={closeWizard} onNavigateToForm={navigateToForm} />
      </WizardModal>
      <WizardModal isOpen={openWizard === 'feedback'} onClose={closeWizard} ariaLabel={t.navFeedback}>
        <FeedbackFormWizard lang={lang} onClose={closeWizard} onNavigateToForm={navigateToForm} />
      </WizardModal>
      <WizardModal isOpen={openWizard === 'application'} onClose={closeWizard} ariaLabel={t.navApplication}>
        <JobApplicationWizard lang={lang} onClose={closeWizard} onNavigateToForm={navigateToForm} />
      </WizardModal>
    </div>
  );
}