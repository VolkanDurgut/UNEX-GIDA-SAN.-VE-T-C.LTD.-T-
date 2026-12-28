import type { Metadata } from 'next';
import { MeetingInfo } from '@/components/meeting-info';
import { premiumContent } from '@/lib/premium-content';

const m = premiumContent.en.meeting;

export const metadata: Metadata = {
  title: m.metaTitle,
  description: m.metaDescription,
  alternates: {
    canonical: '/en/schedule-a-meeting',
    languages: { 'tr-TR': '/gorusme-planla', en: '/en/schedule-a-meeting' },
  },
  openGraph: {
    locale: 'en_US', url: '/en/schedule-a-meeting',
    title: `${m.metaTitle} | Unex Gıda`,
    description: m.metaDescription,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: { title: `${m.metaTitle} | Unex Gıda`, description: m.metaDescription, images: ['/media/paylasim/genel.jpg'] },
};

export default function EnglishMeetingPage() {
  return <MeetingInfo lang="en" />;
}
