import type { Metadata } from 'next';
import { ChairmanPage } from '@/components/chairman-message';

const title = 'A Message from Our Chairman';
const description = 'A message to our business partners from Battal Burak Tunçay, Chairman of the Board of Unex Gıda.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/en/chairmans-message', languages: { 'tr-TR': '/baskanin-mesaji', en: '/en/chairmans-message' } },
  openGraph: {
    url: '/en/chairmans-message',
    title: `${title} | Unex Gıda`,
    description,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: `${title} | Unex Gıda`, description, images: ['/media/paylasim/genel.jpg'] },
};

export default function Page() {
  return <ChairmanPage lang="en" />;
}
