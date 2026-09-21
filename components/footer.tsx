'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Clock3 } from 'lucide-react';
import { products } from '@/lib/data';
import { Reveal } from './motion-primitives';
import { FlourDust } from './flour-dust';
import { translations } from '@/lib/translations';

export function Footer() {
  const pathname = usePathname();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const lang = isEnglish ? 'en' : 'tr';
  const t = translations[lang].footer;
  const nav = translations[lang].nav;

  // Kalitemiz/Katalog sayfalarının İngilizce sürümü henüz yayında değil;
  // hazır olduklarında bu iki href /en/kalitemiz ve /en/katalog olarak
  // güncellenecek.
  const qualityHref = '/kalitemiz';
  const catalogHref = '/katalog';
  const productHref = (slug: string) => (isEnglish ? `/en/products/${slug}` : `/urunlerimiz/${slug}`);

  return (
    <footer className="footer">
      <FlourDust />
      <div className="container">
        <Reveal>
          <div className="footer-top">
            <div className="footer-about">
              <Image src="/logo.png" alt="Unex Gıda" width={74} height={74} />
              <p>{t.about}</p>
            </div>
            <div className="footer-column">
              <h4>{t.corporate}</h4>
              <Link href={qualityHref}>{nav.quality}</Link>
              <Link href={catalogHref}>{nav.catalog}</Link>
            </div>
            <div className="footer-column">
              <h4>{t.productGroups}</h4>
              {products.map((product) => (
                <Link key={product.slug} href={productHref(product.slug)}>
                  {product.name}
                </Link>
              ))}
            </div>
            <div className="footer-column">
              <h4>{t.hours}</h4>
              <p>
                <Clock3 size={15} /> {t.weekdays}
                <br />
                {t.weekdayHours}
              </p>
              <p>
                {t.saturday}
                <br />
                {t.sunday}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <span>Copyright © {new Date().getFullYear()} {t.copyright}</span>
          <span>{t.rights}</span>
          <span className="footer-mark">{t.mark}</span>
        </div>
      </div>
    </footer>
  );
}