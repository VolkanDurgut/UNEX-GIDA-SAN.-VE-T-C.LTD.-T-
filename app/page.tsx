import type { Metadata } from 'next';
import { PremiumHome } from '@/components/premium-home';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/',
      en: '/en',
    },
  },
};

// GÖREV 008/F — Tasarım 2 premium ana sayfa. Önceki bölümlerin onaylı
// metinleri PremiumHome içinde aynen kullanılır (bkz. lib/premium-content.ts).
export default function HomePage() {
  return <PremiumHome lang="tr" />;
}
