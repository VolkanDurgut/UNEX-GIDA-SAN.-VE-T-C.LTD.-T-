import { ExportPageContent } from '@/components/export-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('export', 'tr');

export default function ExportPage() {
  return <ExportPageContent lang="tr" />;
}
