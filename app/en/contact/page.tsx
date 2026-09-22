import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/motion-primitives';
import { ContactForm } from '@/components/contact-form';
import { ContactDepartments } from '@/components/contact-departments';
import { ContactMapLoader } from '@/components/contact-map-loader';
import { ContactTabs } from '@/components/contact-tabs';
import { translations } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Unex Gıda — our Tekirdağ head office, phone and email details.',
  alternates: {
    canonical: '/en/contact',
    languages: {
      'tr-TR': '/iletisim',
      en: '/en/contact',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Contact | Unex Gıda',
    description: 'Get in touch with Unex Gıda — our Tekirdağ head office, phone and email details.',
    url: '/en/contact',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: {
    title: 'Contact | Unex Gıda',
    description: 'Get in touch with Unex Gıda — our Tekirdağ head office, phone and email details.',
    images: ['/og-image.jpg'],
  },
};

export default function EnglishContactPage() {
  const t = translations.en.contact;

  return (
    <main className="page-main">
      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title}
            <br />
            <em>{t.titleEm}</em>
          </>
        }
        text={t.text}
        video="/iletisim-hero.mp4"
      />

      <section className="section-padding contact-section">
        <ContactTabs
          lang="en"
          infoPanel={
            <>
              <div className="container contact-grid">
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

                <Reveal direction="right" delay={0.1}>
                  <ContactForm lang="en" />
                </Reveal>
              </div>

              <div className="container">
                <Reveal>
                  <ContactDepartments lang="en" />
                </Reveal>
              </div>
            </>
          }
        />

        <div className="container">
          <Reveal delay={0.1}>
            <div className="contact-map-section">
              <p className="eyebrow">{t.mapEyebrow}</p>
              <h3>{t.mapTitle}</h3>
              <ContactMapLoader />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}