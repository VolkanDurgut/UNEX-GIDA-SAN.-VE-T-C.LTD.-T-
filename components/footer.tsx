'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Clock3, Phone, MapPin, Instagram, Facebook, Linkedin, ExternalLink } from 'lucide-react';
import { products } from '@/lib/data';
import { Reveal } from './motion-primitives';
import { FlourDust } from './flour-dust';
import { translations } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';

// Grup şirketimiz Unex Lidas (lisanslı depoculuk, Tekirdağ) — header.tsx'teki
// ile aynı doğrulanmış URL (Faz 60, 02.10.2026).
const UNEX_LIDAS_URL = 'https://unexlidas.com.tr';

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
  const exportHref = isEnglish ? '/en/export' : '/ihracat';
  const contactHref = isEnglish ? '/en/contact' : '/iletisim';
  const productHref = (slug: string) => (isEnglish ? `/en/products/${slug}` : `/urunlerimiz/${slug}`);

  // Sosyal medya hesapları — birden fazla bağımsız aramayla doğrulanan
  // gerçek hesaplar (bkz. CLAUDE.md "Doğrulanmış dış bağlantılar").
  const socialLinks = [
    { href: 'https://www.instagram.com/unexflour/', label: t.socialInstagram, Icon: Instagram },
    { href: 'https://www.facebook.com/unexgida/', label: t.socialFacebook, Icon: Facebook },
    {
      href: 'https://tr.linkedin.com/company/unex-g%C4%B1da-sanayi-ve-ticaret-limited-%C5%9Firketi',
      label: t.socialLinkedin,
      Icon: Linkedin,
    },
  ];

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
              <p className="footer-contact-line footer-group-company">
                <ExternalLink size={15} />
                <a href={UNEX_LIDAS_URL} target="_blank" rel="noopener noreferrer">
                  {t.groupCompanyLabel}: {t.groupCompanyLinkText}
                </a>
              </p>
              <div className="footer-social">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
            <div className="footer-column">
              <h4>{t.corporate}</h4>
              <Link href={homeHref}>{nav.home}</Link>
              <Link href={aboutHref}>{nav.about}</Link>
              <Link href={productsHref}>{nav.products}</Link>
              <Link href={qualityHref}>{nav.quality}</Link>
              <Link href={catalogHref}>{nav.catalog}</Link>
              <Link href={exportHref}>{nav.export}</Link>
              <Link href={contactHref}>{nav.contact}</Link>
              <Link href={meetingHref(lang)}>{premiumContent[lang].nav.meeting}</Link>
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
              <p>{t.sunday}</p>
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