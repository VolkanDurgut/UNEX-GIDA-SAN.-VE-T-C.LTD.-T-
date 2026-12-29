import { PrivacyPage } from '@/components/privacy-page';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('privacy', 'en');

export default function Page() {
  return <PrivacyPage lang="en" />;
}
