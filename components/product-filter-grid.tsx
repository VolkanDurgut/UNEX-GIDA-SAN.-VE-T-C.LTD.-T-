'use client';

import { useState } from 'react';
import { products, productCategories, type ProductCategory } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { ProductCard } from './product-card';
import { RevealGroup, RevealItem } from './motion-primitives';

type Filter = 'all' | ProductCategory;

/**
 * Ürünlerimiz sayfası (TR + EN) — Faz 69: kullanım alanına göre filtreleme.
 * Kategoriler yalnızca ürünlerin mevcut açıklamalarındaki kullanım
 * alanlarından türetilmiştir (bkz. `lib/data.ts` → `ProductCategory`).
 * Filtre değişince `RevealGroup` `key` ile yeniden kurulur, böylece kartlar
 * sitedeki standart "reveal" animasyonuyla yeniden belirir.
 */
export function ProductFilterGrid({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].products;
  const [active, setActive] = useState<Filter>('all');

  const visible = active === 'all' ? products : products.filter((product) => product.category === active);
  const options: { value: Filter; label: string }[] = [
    { value: 'all', label: t.filterAll },
    ...productCategories.map((category) => ({ value: category as Filter, label: t.categories[category] })),
  ];

  return (
    <>
      <div className="product-filter" role="group" aria-label={t.filterAria}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`product-filter-chip${active === option.value ? ' active' : ''}`}
            aria-pressed={active === option.value}
            onClick={() => setActive(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="product-filter-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? t.resultLabelOne : t.resultLabelMany}
      </p>

      <RevealGroup key={active} className="product-grid">
        {visible.map((product) => (
          <RevealItem key={product.slug}>
            <ProductCard product={product} lang={lang} />
          </RevealItem>
        ))}
      </RevealGroup>
    </>
  );
}
