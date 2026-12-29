import { PremiumAbout } from '@/components/premium-about';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('about', 'en');

export default function EnglishAboutPage() {
  return <PremiumAbout lang="en" />;
}
