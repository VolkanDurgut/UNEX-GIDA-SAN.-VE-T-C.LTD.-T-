import type { Metadata } from 'next';
import { PrivacyPage } from '@/components/privacy-page';
import { privacy } from '@/lib/privacy';

const { metaTitle, metaDescription } = privacy.en;
const title = `${metaTitle} | Unex Gıda`;

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: '/en/privacy', languages: { 'tr-TR': '/kvkk', en: '/en/privacy' } },
  openGraph: {
    locale: 'en_US', url: '/en/privacy',
    title,
    description: metaDescription,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title, description: metaDescription, images: ['/media/paylasim/genel.jpg'] },
};

export default function Page() {
  return <PrivacyPage lang="en" />;
}
