'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { liftBag } from '@/lib/flying-bag';
import { bagImage, flourName, formatSpec, products } from '@/lib/data';
import { productCopy } from '@/lib/product-copy';
import { translations, type Lang } from '@/lib/translations';
import { ExportQuote } from './export-quote';
import { FlipName } from './letters';
import { RollingText } from './rolling-text';
import { useTransition } from './transition-context';
import styles from './product-stage.module.css';

/** Seçilen un, un tepesinin üzerinde büyük durur; yanında o unla yapılan ürün ve teknik değerleri. */
export function ProductStage({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const bag = useRef<HTMLDivElement>(null);
  const { skipNextTransitionRef } = useTransition();
  const t = translations[lang];
  const { slug, food, specs } = products[active];
  const name = flourName(products[active], lang);
  const { text } = productCopy[lang][slug];
  const uses = t.productUse as Record<string, string>;
  const specLabels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};

  return (
    <div className={styles.stage}>
      <div className={styles.show} aria-live="polite">
        <div className={styles.scene}>
          <Image className={styles.mound} src="/media/marka/un-tepesi.webp" alt="" width={1000} height={500} unoptimized />
          <div className={styles.bag} key={slug} ref={bag}><Image src={bagImage(slug, lang)} alt={name} width={1920} height={1920} unoptimized /></div>
          <Image className={styles.front} src="/media/marka/un-tepesi.webp" alt="" width={1000} height={500} unoptimized />
          <div className={styles.food} key={food}><Image src={`/media/urunler/yemek/${food}.webp`} alt="" fill unoptimized /></div>
        </div>
        <div className={styles.info}>
          <p className={styles.use} key={`${slug}-use`}>{uses[slug]}</p>
          <FlipName value={name} />
          <p className={styles.text} key={`${slug}-text`}>{text}</p>
          <dl>
            {specs.map(([label, value]) => <div key={label}><dt>{specLabels[label] ?? label}</dt><dd><RollingText value={formatSpec(value, lang)} arrive={false} /></dd></div>)}
            <div><dt>{t.exportPage.bag}</dt><dd>{t.exportPage.bagValue}</dd></div>
          </dl>
          <div className={styles.actions}>
            <ExportQuote key={slug} lang={lang} product={slug} />
            <Link className="ph-link" href={`${lang === 'en' ? '/en/products' : '/urunlerimiz'}/${slug}`}
              onClick={(event) => {
                if (liftBag(event, slug, bag.current?.querySelector('img'))) skipNextTransitionRef.current = true;
              }}
            >{t.products.detail}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <div className={styles.picker} role="group" aria-label={t.products.title}>
        {products.map((product, i) => (
          <button key={product.slug} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span><Image src={`/media/urunler/yemek/${product.food}.webp`} alt="" fill sizes="(max-width: 900px) 22vw, 130px" /></span>
            {flourName(product, lang)}
          </button>
        ))}
      </div>
    </div>
  );
}
