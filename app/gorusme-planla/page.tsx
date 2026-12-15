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
};

export default function MeetingPage() {
  return <MeetingInfo lang="tr" />;
}
