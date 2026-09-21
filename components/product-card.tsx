import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, PackageOpen } from 'lucide-react';
import { Product } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';

export function ProductCard({ product, lang = 'tr' }: { product: Product; lang?: Lang }) {
  const t = translations[lang];
  const use = t.productUse[product.slug as keyof typeof t.productUse] ?? product.use;
  // Ürünlerimiz detay sayfalarının İngilizce sürümü hazır olduğunda
  // /en/urunlerimiz/${product.slug} olacak.
  const href = `/urunlerimiz/${product.slug}`;

  return (
    <Link href={href} className="product-card">
      <div className={`product-visual ${product.image ? 'has-image' : ''}`}>
        {product.image ? (
          <div className="img-wrap">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 900px) 45vw, 260px"
            />
          </div>
        ) : (
          <div className="placeholder">
            <PackageOpen size={25} />
            <span>
              {t.home.products.imageSoon.split('\n')[0]}
              <br />
              {t.home.products.imageSoon.split('\n')[1]}
            </span>
          </div>
        )}
        
      </div>
      <div className="product-card-info">
        <div>
          <p className="product-use">{use}</p>
          <h3>{product.name}</h3>
        </div>
        <ArrowUpRight size={19} />
      </div>
    </Link>
  );
}