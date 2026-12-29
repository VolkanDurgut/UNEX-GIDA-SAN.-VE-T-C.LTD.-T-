import { ExportPageContent } from '@/components/export-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('export', 'en');

export default function EnglishExportPage() {
  return <ExportPageContent lang="en" />;
}
