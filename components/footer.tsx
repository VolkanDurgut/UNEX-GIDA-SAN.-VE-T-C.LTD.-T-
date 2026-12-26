'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Instagram, Facebook, Linkedin } from 'lucide-react';
import { mainProducts } from '@/lib/data';
import { translations } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import closing from './home-closing.module.css';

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
  const qualityHref = isEnglish ? '/en/production' : '/uretim';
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

  const corporateLinks = [
    [homeHref, nav.home], [aboutHref, nav.about], [qualityHref, nav.quality],
    [exportHref, nav.export], [catalogHref, nav.catalog], [contactHref, nav.contact],
    [meetingHref(lang), premiumContent[lang].nav.meeting],
  ];

  return (
    <footer className={closing.footer} lang={lang}>
      <div className={closing.footerInner}>
        <div className={closing.footerGrid}>
          <div className={closing.brand}>
            <Link href={homeHref} aria-label={`UNEX GIDA — ${nav.home}`}>
              <Image src="/logo.png" alt="" width={96} height={96} />
            </Link>
            <p>{t.about}</p>
            <div className={closing.social}>
              {socialLinks.map(({ href, label, Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-labelledby="home-footer-corporate">
            <h2 id="home-footer-corporate">{t.corporate}</h2>
            <ul>{corporateLinks.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="home-footer-products">
            <h2 id="home-footer-products">{t.productGroups}</h2>
            <ul>
              <li><Link href={productsHref}>{nav.products}</Link></li>
              {mainProducts.map(({ slug, name }) => <li key={slug}><Link href={productHref(slug)}>{name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>{nav.contact}</h2>
            <address>
              <a href={`tel:${c.companyPhoneValue.replace(/[^+\d]/g, '')}`}>{c.companyPhoneValue}</a>
              <a href={`mailto:${c.email}`}>{c.email}</a>
              <span>{c.address}</span>
            </address>
            <p className={closing.hours}><strong>{t.hours}</strong><br />{t.weekdays} {t.weekdayHours}<br />{t.sunday}</p>
            <a className={closing.group} href={UNEX_LIDAS_URL} target="_blank" rel="noopener noreferrer">
              {t.groupCompanyLinkText}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={closing.copyright}>
          <span>© {new Date().getFullYear()} {t.copyright}</span>
          <span>{t.rights}</span>
          <span>{t.mark}</span>
        </div>
      </div>
    </footer>
  );
}
