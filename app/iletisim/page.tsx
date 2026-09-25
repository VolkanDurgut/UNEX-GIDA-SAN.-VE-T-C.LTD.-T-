import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/motion-primitives';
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
        {/* ContactTabs "?form=message" gibi bir sorgu parametresini okumak
            için useSearchParams kullanıyor — Next.js bu hook'u kullanan
            bileşenlerin bir Suspense sınırı içinde olmasını zorunlu kılıyor
            (aksi halde statik derleme sırasında hata verir). */}
        <Suspense fallback={null}>
          <ContactTabs />
        </Suspense>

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