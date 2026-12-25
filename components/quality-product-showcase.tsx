import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/lib/data';
import type { Lang } from '@/lib/translations';
import { RevealGroup, RevealItem } from './motion-primitives';
import styles from './quality-page.module.css';

// Package weights follow the existing catalog.
const packages = [
  ['baker-plus-flour', 50],
  ['biscuit-flour', 25],
  ['super-baker-flour', 50],
  ['baker-flour', 50],
  ['multi-purpose-flour', 25],
  ['noodle-and-pasta-flour', 25],
] as const;

export function QualityProductShowcase({ lang }: { lang: Lang }) {
  const productPath = lang === 'tr' ? '/urunlerimiz' : '/en/products';

  return (
    <RevealGroup className={styles.products}>
      {packages.map(([slug, weight]) => {
        const product = products.find((entry) => entry.slug === slug);
        if (!product?.image) return null;
        return (
          <RevealItem key={slug}>
            <Link className={styles.product} href={`${productPath}/${slug}`}>
              <span className={styles.productImage}>
                <Image src={product.image} alt="" fill
                  sizes="(max-width: 460px) 50vw, (max-width: 820px) 34vw, 260px" />
              </span>
              <span className={styles.productName}>{product.name}</span>
              <span className={styles.productMeta}>{weight} kg <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
