import { CatalogPageContent } from '@/components/catalog-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('catalog', 'en');

export default function EnglishCatalogPage() {
  return <CatalogPageContent lang="en" />;
}
