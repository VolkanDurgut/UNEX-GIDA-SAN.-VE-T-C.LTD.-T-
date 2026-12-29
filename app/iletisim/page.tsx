import { ContactPageContent } from '@/components/contact-page-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('contact', 'tr');

export default function ContactPage() {
  return <ContactPageContent lang="tr" />;
}
