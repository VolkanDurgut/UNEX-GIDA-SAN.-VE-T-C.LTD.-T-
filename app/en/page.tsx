import { PremiumHome } from '@/components/premium-home';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('home', 'en');

export default function EnglishHomePage() {
  return <PremiumHome lang="en" />;
}
