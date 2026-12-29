import { ChairmanPage } from '@/components/chairman-message';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('chairman', 'en');

export default function Page() {
  return <ChairmanPage lang="en" />;
}
