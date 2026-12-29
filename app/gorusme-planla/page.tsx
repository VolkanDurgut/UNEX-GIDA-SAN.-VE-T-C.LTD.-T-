import { MeetingInfo } from '@/components/meeting-info';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('meeting', 'tr');

export default function MeetingPage() {
  return <MeetingInfo lang="tr" />;
}
