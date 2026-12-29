import { PlantTour } from '@/components/plant-tour';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('production', 'en');

export default function ProductionPage() {
  return <PlantTour lang="en" />;
}
