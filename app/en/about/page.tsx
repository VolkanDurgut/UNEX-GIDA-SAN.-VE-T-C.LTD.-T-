import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, Handshake } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Stats } from '@/components/stats';
import { FlourDust } from '@/components/flour-dust';
import { Reveal } from '@/components/motion-primitives';
import { translations } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Over 30 years of experience, more than 1 million tons of wheat flour processed, and exports to 50+ countries — the story of Unex Gıda.',
  alternates: {
    canonical: '/en/about',
    languages: {
      'tr-TR': '/hakkimizda',
      en: '/en/about',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'About Us | Unex Gıda',
    description:
      'Over 30 years of experience, more than 1 million tons of wheat flour processed, and exports to 50+ countries — the story of Unex Gıda.',
    url: '/en/about',
    images: [{ url: '/hakkimizda-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda About Us' }],
  },
  twitter: {
    title: 'About Us | Unex Gıda',
    description:
      'Over 30 years of experience, more than 1 million tons of wheat flour processed, and exports to 50+ countries — the story of Unex Gıda.',
    images: ['/hakkimizda-og.jpg'],
  },
};

export default function EnglishAboutPage() {
  const t = translations.en.about;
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
        image="/hakkimizda-hero.jpg"
        overlayImage="/export-network-map-transparent.png"
        overlayBlend="normal"
        badgesImage="/certifications-badges-transparent.png"
        theme="light"
      />

      <section className="about-navy-block">
        <FlourDust />
        <div className="about-navy-content">
          <div className="container">
            <Reveal>
              <div className="about-heading-centered">
                <p className="eyebrow">{t.sectionEyebrow}</p>
                <h2>
                  {t.sectionTitle}
                  <br />
                  <em>{t.sectionTitleEm}</em>
                </h2>
              </div>
            </Reveal>
          </div>
          <div className="container about-grid">
            <Reveal direction="left">
              <div className="body-copy">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <div className="about-video-frame">
                <video src="/hakkimizda-tanitim.mp4" autoPlay loop muted playsInline aria-hidden="true" />
                <div className="about-video-fade" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
          <div className="container">
            <Reveal>
              <figure className="about-archive">
                <Image
                  src="/hakkimizda-arsiv.jpg"
                  alt="Black-and-white archive photograph of milling machinery"
                  width={840}
                  height={1120}
                  sizes="(max-width: 640px) 80vw, 400px"
                />
              </figure>
            </Reveal>
          </div>
        </div>

        <Stats lang="en" />
      </section>

      <section className="statement-band">
        <Reveal className="container statement-inner">
          <Handshake size={25} />
          <h2>
            {t.statementTitle}
            <br />
            <em>{t.statementTitleEm}</em>
          </h2>
          <Link href="/en/contact" className="button button-gold">
            {t.statementCta} <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}