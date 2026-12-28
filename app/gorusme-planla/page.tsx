import type { Metadata } from 'next';
import { MeetingInfo } from '@/components/meeting-info';
import { premiumContent } from '@/lib/premium-content';

const m = premiumContent.tr.meeting;

export const metadata: Metadata = {
  title: m.metaTitle,
  description: m.metaDescription,
  alternates: {
    canonical: '/gorusme-planla',
    languages: { 'tr-TR': '/gorusme-planla', en: '/en/schedule-a-meeting' },
  },
  openGraph: {
    url: '/gorusme-planla',
    title: `${m.metaTitle} | Unex Gıda`,
    description: m.metaDescription,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: `${m.metaTitle} | Unex Gıda`, description: m.metaDescription, images: ['/media/paylasim/genel.jpg'] },
};

export default function MeetingPage() {
  return <MeetingInfo lang="tr" />;
}
