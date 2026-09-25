'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Clock3, Phone, MapPin } from 'lucide-react';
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
  // Telefon/adres için — bu bilgiler translations[lang].contact altında
  // tanımlı, header'daki Firma Bilgileri şeridiyle aynı kaynak.
  const c = translations[lang].contact;

  const homeHref = isEnglish ? '/en' : '/';
  const aboutHref = isEnglish ? '/en/about' : '/hakkimizda';
  const productsHref = isEnglish ? '/en/products' : '/urunlerimiz';
  const qualityHref = isEnglish ? '/en/quality' : '/kalitemiz';
  const catalogHref = isEnglish ? '/en/catalog' : '/katalog';
  const contactHref = isEnglish ? '/en/contact' : '/iletisim';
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
              <p className="footer-contact-line">
                <Phone size={15} /> {c.companyPhoneValue}
              </p>
              <p className="footer-contact-line">
                <MapPin size={15} /> {c.address}
              </p>
            </div>
            <div className="footer-column">
              <h4>{t.corporate}</h4>
              <Link href={homeHref}>{nav.home}</Link>
              <Link href={aboutHref}>{nav.about}</Link>
              <Link href={productsHref}>{nav.products}</Link>
              <Link href={qualityHref}>{nav.quality}</Link>
              <Link href={catalogHref}>{nav.catalog}</Link>
              <Link href={contactHref}>{nav.contact}</Link>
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