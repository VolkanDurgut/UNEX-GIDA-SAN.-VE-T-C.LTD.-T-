import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/lib/data';
import type { Lang } from '@/lib/translations';
import { RevealGroup, RevealItem } from './motion-primitives';
import styles from './quality-page.module.css';

export function QualityProductShowcase({ lang }: { lang: Lang }) {
  const productPath = lang === 'tr' ? '/urunlerimiz' : '/en/products';

  return (
    <RevealGroup className={styles.products}>
      {products.map(({ slug, name, image, weight }) => {
        if (!image) return null;
        return (
          <RevealItem key={slug}>
            <Link className={styles.product} href={`${productPath}/${slug}`}>
              <span className={styles.productImage}>
                <Image src={image} alt="" fill
                  sizes="(max-width: 460px) 50vw, (max-width: 820px) 34vw, 260px" />
              </span>
              <span className={styles.productName}>{name}</span>
              <span className={styles.productMeta}>{weight} kg <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
