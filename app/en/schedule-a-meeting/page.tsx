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
  openGraph: { locale: 'en_US', url: '/en/schedule-a-meeting', title: m.metaTitle, description: m.metaDescription },
};

export default function EnglishMeetingPage() {
  return <MeetingInfo lang="en" />;
}
