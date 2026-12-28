import Image from 'next/image';
import type { Product } from '@/lib/data';
import s from './quote-visual.module.css';

/** Teklif formunun görseli: önce paketleme hattı, un seçilince o unun kendi çuvalı. */
export function QuoteVisual({ product }: { product?: Product }) {
  return (
    <aside className={s.visual} aria-hidden="true">
      <Image className={s.photo} src="/media/fabrika-turu/paketleme.webp" alt="" fill quality={88} sizes="1400px" />
      {product && (
        <div key={product.slug} className={s.product}>
          <Image src={`/media/urunler/cuval/${product.slug}.webp`} alt="" width={1200} height={1200} quality={88} sizes="720px" />
        </div>
      )}
      <Image className={s.brand} src="/logo.png" width={74} height={69} alt="" />
    </aside>
  );
}
