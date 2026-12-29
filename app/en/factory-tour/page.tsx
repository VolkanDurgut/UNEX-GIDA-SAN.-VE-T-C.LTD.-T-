import { PlantTabs } from '@/components/plant-tabs';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('tour', 'en');

export default function FactoryTourPage() {
  return <main lang="en"><PlantTabs lang="en" /></main>;
}
