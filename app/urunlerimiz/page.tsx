import { ProductListing } from '@/components/product-listing';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('products', 'tr');

export default function ProductsPage() {
  return <ProductListing lang="tr" />;
}
