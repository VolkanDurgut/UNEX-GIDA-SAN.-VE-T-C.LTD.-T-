import { PlantTabs } from '@/components/plant-tabs';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('tour', 'tr');

export default function FactoryTourPage() {
  return <main lang="tr"><PlantTabs lang="tr" /></main>;
}
