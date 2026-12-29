import { PlantTour } from '@/components/plant-tour';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('production', 'tr');

export default function ProductionPage() {
  return <PlantTour lang="tr" />;
}
