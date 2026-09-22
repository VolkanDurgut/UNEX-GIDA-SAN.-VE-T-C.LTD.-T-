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
  title: 'İletişim',
  description: 'Unex Gıda ile iletişime geçin — Tekirdağ merkez ofisimiz, telefon ve e-posta bilgilerimiz.',
  alternates: {
    canonical: '/iletisim',
    languages: {
      'tr-TR': '/iletisim',
      en: '/en/contact',
    },
  },
  openGraph: {
    title: 'İletişim | Unex Gıda',
    description: 'Unex Gıda ile iletişime geçin — Tekirdağ merkez ofisimiz, telefon ve e-posta bilgilerimiz.',
    url: '/iletisim',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: {
    title: 'İletişim | Unex Gıda',
    description: 'Unex Gıda ile iletişime geçin — Tekirdağ merkez ofisimiz, telefon ve e-posta bilgilerimiz.',
    images: ['/og-image.jpg'],
  },
};

export default function ContactPage() {
  const t = translations.tr.contact;

  return (
    <main className="page-main">
      <PageHero
        eyebrow="İLETİŞİME GEÇİN"
        title={
          <>
            Bir fikriniz mi
            <br />
            <em>var?</em>
          </>
        }
        text="İyi ortaklıklar iyi bir konuşmayla başlar."
        video="/iletisim-hero.mp4"
      />

      <section className="section-padding contact-section">
        <ContactTabs
          infoPanel={
            <>
              <div className="container contact-grid">
                <Reveal direction="left">
                  <div className="contact-details">
                    <p className="eyebrow">UNEX&apos;E ULAŞIN</p>
                    <h2>
                      Size nasıl
                      <br />
                      <em>yardımcı olabiliriz?</em>
                    </h2>

                    <div className="contact-item">
                      <MapPin size={20} />
                      <div>
                        <strong>Bize Ulaşın</strong>
                        <p>İstiklal Mahallesi Cemal Ünlü Saraç Caddesi No:20 Süleymanpaşa / Tekirdağ / Türkiye</p>
                      </div>
                    </div>
                    <div className="contact-item">
                      <Phone size={20} />
                      <div>
                        <strong>Bizi Arayın</strong>
                        <p>
                          Tel +90 282 440 08 70
                          <br />
                          Faks +90 282 440 08 69
                        </p>
                      </div>
                    </div>
                    <div className="contact-item">
                      <Mail size={20} />
                      <div>
                        <strong>Bize Yazın</strong>
                        <p>info@unex.com.tr</p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal direction="right" delay={0.1}>
                  <ContactForm />
                </Reveal>
              </div>

              <div className="container">
                <Reveal>
                  <ContactDepartments />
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