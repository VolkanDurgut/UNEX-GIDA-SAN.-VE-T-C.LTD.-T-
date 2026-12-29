import type { Metadata } from 'next';
import { ChairmanPage } from '@/components/chairman-message';

const title = 'Başkan’ın Mesajı';
const description = 'Unex Gıda Yönetim Kurulu Başkanı Battal Burak Tunçay’ın iş ortaklarına mesajı.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/baskanin-mesaji', languages: { 'tr-TR': '/baskanin-mesaji', en: '/en/chairmans-message' } },
  openGraph: {
    url: '/baskanin-mesaji',
    title: `${title} | Unex Gıda`,
    description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: `${title} | Unex Gıda`, description, images: ['/media/paylasim/genel.jpg'] },
};

export default function Page() {
  return <ChairmanPage lang="tr" />;
}
