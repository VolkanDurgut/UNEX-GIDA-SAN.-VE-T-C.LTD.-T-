import { PremiumAbout } from '@/components/premium-about';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('about', 'tr');

export default function AboutPage() {
  return <PremiumAbout lang="tr" />;
}
