import { PrivacyPage } from '@/components/privacy-page';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('privacy', 'tr');

export default function Page() {
  return <PrivacyPage lang="tr" />;
}
