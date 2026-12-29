import { PremiumHome } from '@/components/premium-home';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('home', 'tr');

// GÖREV 008/F — Tasarım 2 premium ana sayfa. Önceki bölümlerin onaylı
// metinleri PremiumHome içinde aynen kullanılır (bkz. lib/premium-content.ts).
export default function HomePage() {
  return <PremiumHome lang="tr" />;
}
