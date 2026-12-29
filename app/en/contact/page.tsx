import { ContactPageContent } from '@/components/contact-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('contact', 'en');

export default function EnglishContactPage() {
  return <ContactPageContent lang="en" />;
}
