import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { AboutSummary } from '@/components/about-summary';
import { Together } from '@/components/together';
import { ProductPreview } from '@/components/product-preview';
import { Reveal } from '@/components/motion-primitives';
import { Stats } from '@/components/stats';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/',
      en: '/en',
    },
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="home-stats-band">
        <div className="container">
          <p className="eyebrow center">RAKAMLARLA UNEX GIDA</p>
        </div>
        <Stats />
      </section>

      <AboutSummary />
      <ProductPreview />
      <Together />

      <section className="statement-band">
        <Reveal className="container statement-inner">
          <Sparkles size={25} />
          <h2>
            Her tarifin bir başlangıcı vardır.
            <br />
            <em>Sizinkini değerli kılın.</em>
          </h2>
          <Link href="/iletisim" className="button button-gold">
            Bize Ulaşın <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}