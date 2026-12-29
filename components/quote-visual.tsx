import Image from 'next/image';
import { bagImage, type Product } from '@/lib/data';
import type { Lang } from '@/lib/translations';
import s from './quote-visual.module.css';

/** Teklif formunun görseli: önce paketleme hattı, un seçilince o unun kendi çuvalı. */
export function QuoteVisual({ product, lang }: { product?: Product; lang: Lang }) {
  return (
    <aside className={s.visual} aria-hidden="true">
      <Image className={s.photo} src="/media/fabrika-turu/paketleme.webp" alt="" fill quality={88} sizes="1400px" />
      {product && (
        <div key={product.slug} className={s.product}>
          <Image src={bagImage(product.slug, lang)} alt="" width={1920} height={1920} quality={88} sizes="720px" />
        </div>
      )}
      <Image className={s.brand} src="/logo.png" width={74} height={69} alt="" />
    </aside>
  );
}
