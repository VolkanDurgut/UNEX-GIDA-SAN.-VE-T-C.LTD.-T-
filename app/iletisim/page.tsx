import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/contact-page-content';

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
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: {
    title: 'İletişim | Unex Gıda',
    description: 'Unex Gıda ile iletişime geçin — Tekirdağ merkez ofisimiz, telefon ve e-posta bilgilerimiz.',
    images: ['/media/paylasim/genel.jpg'],
  },
};

export default function ContactPage() {
  return <ContactPageContent lang="tr" />;
}
