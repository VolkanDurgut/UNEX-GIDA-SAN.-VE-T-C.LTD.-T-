import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { AboutSummary } from '@/components/about-summary';
import { Together } from '@/components/together';
import { ProductPreview } from '@/components/product-preview';
import { Reveal } from '@/components/motion-primitives';
import { Stats } from '@/components/stats';
import { translations } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Unex Gıda | Wheat Flour Production and Export',
  description:
    'A wheat flour producer and exporter with over 30 years of experience, producing more than 1 million tons and exporting to 50+ countries.',
  alternates: {
    canonical: '/en',
    languages: {
      'tr-TR': '/',
      en: '/en',
    },
  },
  openGraph: {
    locale: 'en_US',
    url: '/en',
    title: 'Unex Gıda | Wheat Flour Production and Export',
    description:
      'A wheat flour producer and exporter with over 30 years of experience, producing more than 1 million tons and exporting to 50+ countries.',
  },
};

export default function EnglishHomePage() {
  const t = translations.en.home.statement;
  const statsEyebrow = translations.en.home.statsEyebrow;
  return (
    <main>
      <Hero lang="en" />

      <section className="home-stats-band">
        <div className="container">
          <p className="eyebrow center">{statsEyebrow}</p>
        </div>
        <Stats lang="en" />
      </section>

      <AboutSummary lang="en" />
      <ProductPreview lang="en" />
      <Together lang="en" />

      <section className="statement-band">
        <Reveal className="container statement-inner">
          <Sparkles size={25} />
          <h2>
            {t.title}
            <br />
            <em>{t.titleEm}</em>
          </h2>
          <Link href="/en/contact" className="button button-gold">
            {t.cta} <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}