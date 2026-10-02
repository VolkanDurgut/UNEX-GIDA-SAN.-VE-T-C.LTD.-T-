import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, ShieldCheck, ClipboardCheck, Users, SprayCan, Wrench } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { QualityProductShowcase } from '@/components/quality-product-showcase';
import { FlourDust } from '@/components/flour-dust';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion-primitives';
import { translations } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Quality',
  description:
    "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
  alternates: {
    canonical: '/en/quality',
    languages: {
      'tr-TR': '/kalitemiz',
      en: '/en/quality',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Quality | Unex Gıda',
    description:
      "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
    url: '/en/quality',
    images: [{ url: '/kalitemiz-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Quality Lab' }],
  },
  twitter: {
    title: 'Quality | Unex Gıda',
    description:
      "From quality control to product reliability — Unex Gıda's wheat flour production standards and the uninterrupted support we offer our partners.",
    images: ['/kalitemiz-og.jpg'],
  },
};

export default function EnglishQualityPage() {
  const t = translations.en.quality;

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
        image="/quality-lab.jpg"
      />

      <section className="section-padding quality-copy">
        <div className="container quality-layout">
          <Reveal direction="left">
            <div>
              <p className="eyebrow">{t.partnershipEyebrow}</p>
              <h2>
                {t.partnershipTitle} <em>{t.partnershipTitleEm}</em>
              </h2>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <div className="body-copy">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
          </Reveal>
        </div>
        <div className="container">
          <Reveal delay={0.1}>
            <QualityProductShowcase />
          </Reveal>
        </div>
      </section>

      <section className="statement-certs">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t.certsEyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="cert-badges-image">
              <Image
                src="/certifications-badges-white.png"
                alt={t.certsAlt}
                width={1151}
                height={180}
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="cert-note">{t.certsNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="quality-navy-block">
        <FlourDust />
        <div className="section-padding quality-hygiene">
          <div className="container quality-layout">
            <Reveal direction="left">
              <div>
                <p className="eyebrow">{t.hygieneEyebrow}</p>
                <h2>
                  {t.hygieneTitle} <em>{t.hygieneTitleEm}</em>
                </h2>
                <div className="body-copy">
                  <p>{t.hygieneText}</p>
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <div className="hygiene-photo">
                <Image
                  src="/hygiene-facility.jpg"
                  alt={t.hygienePhotoAlt}
                  width={1000}
                  height={641}
                />
                <div className="hygiene-photo-fade" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
          <div className="container">
            <RevealGroup className="hygiene-list">
              <RevealItem className="hygiene-item">
                <ClipboardCheck size={20} />
                <span>{t.hygieneItems[0]}</span>
              </RevealItem>
              <RevealItem className="hygiene-item">
                <Users size={20} />
                <span>{t.hygieneItems[1]}</span>
              </RevealItem>
              <RevealItem className="hygiene-item">
                <SprayCan size={20} />
                <span>{t.hygieneItems[2]}</span>
              </RevealItem>
              <RevealItem className="hygiene-item">
                <Wrench size={20} />
                <span>{t.hygieneItems[3]}</span>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="statement-band">
        <Reveal className="container statement-inner">
          <ShieldCheck size={25} />
          <h2>
            {t.statementTitle}
            <br />
            <em>{t.statementTitleEm}</em>
          </h2>
          <Link href="/en/contact?form=message" className="button button-gold">
            {t.statementCta} <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}