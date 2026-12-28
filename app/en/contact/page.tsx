import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/contact-page-content';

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
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: {
    title: 'Contact | Unex Gıda',
    description: 'Get in touch with Unex Gıda — our Tekirdağ head office, phone and email details.',
    images: ['/media/paylasim/genel.jpg'],
  },
};

export default function EnglishContactPage() {
  return <ContactPageContent lang="en" />;
}
