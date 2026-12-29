import { ProductListing } from '@/components/product-listing';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('products', 'en');

export default function ProductsPage() {
  return <ProductListing lang="en" />;
}
