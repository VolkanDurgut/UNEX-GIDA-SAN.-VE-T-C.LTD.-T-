import type { Metadata } from 'next';
import { PageHero } from '@/components/page-hero';
import { FlourDust } from '@/components/flour-dust';
import { CatalogShowcase } from '@/components/catalog-showcase';
import { translations } from '@/lib/translations';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
  alternates: {
    canonical: '/en/catalog',
    languages: {
      'tr-TR': '/katalog',
      en: '/en/catalog',
    },
  },
  openGraph: {
    locale: 'en_US',
    title: 'Catalog | Unex Gıda',
    description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
    url: '/en/catalog',
    images: [{ url: '/katalog-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Team' }],
  },
  twitter: {
    title: 'Catalog | Unex Gıda',
    description: 'Download the Unex Gıda product catalog — detailed information about our product portfolio and expertise.',
    images: ['/katalog-og.jpg'],
  },
};

export default function EnglishCatalogPage() {
  const t = translations.en.catalog;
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
        image="/team-photo.jpg"
      />
      <section className="section-padding catalog-section">
        <FlourDust />
        <div className="container">
          <CatalogShowcase lang="en" />
        </div>
      </section>
    </main>
  );
}