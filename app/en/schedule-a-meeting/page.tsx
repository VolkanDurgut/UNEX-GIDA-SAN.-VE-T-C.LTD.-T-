import { MeetingInfo } from '@/components/meeting-info';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('meeting', 'en');

export default function EnglishMeetingPage() {
  return <MeetingInfo lang="en" />;
}
