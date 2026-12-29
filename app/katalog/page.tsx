import { CatalogPageContent } from '@/components/catalog-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('catalog', 'tr');

export default function CatalogPage() {
  return <CatalogPageContent lang="tr" />;
}
