'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { contactMapHref } from '@/lib/contact-location';
import { flourName, mainProducts } from '@/lib/data';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent, meetingHref } from '@/lib/premium-content';
import { privacy, privacyHref } from '@/lib/privacy';
import s from './footer.module.css';

// Grup şirketimiz Unex Lidas (lisanslı depoculuk, Tekirdağ) — header.tsx'teki
// ile aynı doğrulanmış URL (Faz 60, 02.10.2026).
const UNEX_LIDAS_URL = 'https://unexlidas.com.tr';

/** Dakika başında haber verir; sekme arka plandan dönünce de saati tazeler. */
function everyMinute(update: () => void) {
  let timer = 0;
  const next = () => { timer = window.setTimeout(() => { update(); next(); }, 60_000 - (Date.now() % 60_000) + 50); };
  next();
  document.addEventListener('visibilitychange', update);
  return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', update); };
}
const currentMinute = () => Math.floor(Date.now() / 60_000);

/** Türkiye saati; ziyaretçinin cihazında hesaplanır, dış servis kullanmaz. */
function LocalTime({ lang, className }: { lang: Lang; className: string }) {
  const minute = useSyncExternalStore(everyMinute, currentMinute, () => null);
  const time = minute === null ? null : new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(minute * 60_000);
  const t = translations[lang].footer;
  return (
    <p className={`${s.clock} ${className}`} role="group" aria-label={t.localTime}>
      <span lang="tr">{t.place}</span>
      <strong data-ready={time ? '' : undefined}>{time ?? '00:00'}</strong><small> · GMT+3</small>
    </p>
  );
}

/** Bağlantı sütunu: masaüstünde hep açık, telefonda başlığına dokununca açılır. */
function LinkColumn({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className={s.links} aria-label={title} data-open={open || undefined}>
      <h2 className={s.heading}>{title}</h2>
      <button type="button" className={s.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {title}<ChevronDown size={20} aria-hidden="true" />
      </button>
      <div id={id} className={s.panel}><ul>{children}</ul></div>
    </nav>
  );
}

export function Footer() {
  const pathname = usePathname();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const lang = isEnglish ? 'en' : 'tr';
  const t = translations[lang].footer;
  const nav = translations[lang].nav;
  // Telefon, e-posta ve adres İletişim sayfasıyla aynı kaynaktan gelir.
  const c = translations[lang].contact;

  const homeHref = isEnglish ? '/en' : '/';
  const productsHref = isEnglish ? '/en/products' : '/urunlerimiz';
  const productHref = (slug: string) => `${productsHref}/${slug}`;

  // Sosyal medya hesapları — birden fazla bağımsız aramayla doğrulanan
  // gerçek hesaplar (bkz. CLAUDE.md "Doğrulanmış dış bağlantılar").
  const socialLinks = [
    {
      href: 'https://tr.linkedin.com/company/unex-g%C4%B1da-sanayi-ve-ticaret-limited-%C5%9Firketi',
      label: t.socialLinkedin,
      Icon: Linkedin,
    },
    { href: 'https://www.instagram.com/unexflour/', label: t.socialInstagram, Icon: Instagram },
    { href: 'https://www.facebook.com/unexgida/', label: t.socialFacebook, Icon: Facebook },
  ];

  const corporateLinks = [
    [isEnglish ? '/en/about' : '/hakkimizda', nav.about],
    [isEnglish ? '/en/production' : '/uretim', nav.quality],
    [isEnglish ? '/en/export' : '/ihracat', nav.export],
    [isEnglish ? '/en/catalog' : '/katalog', nav.catalog],
    [isEnglish ? '/en/contact' : '/iletisim', nav.contact],
    [meetingHref(lang), premiumContent[lang].nav.meeting],
  ];

  const toTop = () => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
  };

  return (
    <footer className={s.footer} lang={lang} data-home={pathname === homeHref || undefined}>
      <div className={s.inner}>
        <div className={s.closing}>
          <p className={s.signature}>{t.mark[0]} <em>{t.mark[1]}</em></p>
          <LocalTime lang={lang} className={s.clockTop} />
        </div>
        <div className={s.grid}>
          <div className={s.brand}>
            <Link href={homeHref} aria-label={`UNEX GIDA — ${nav.home}`}>
              <Image src="/logo.png" alt="" width={120} height={120} />
            </Link>
            <p>{t.about}</p>
            <div className={s.social}>
              {socialLinks.map(({ href, label, Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <LinkColumn id="footer-corporate" title={t.corporate}>
            {corporateLinks.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            <li><a href={UNEX_LIDAS_URL} target="_blank" rel="noopener noreferrer">{nav.groupCompany}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
          </LinkColumn>
          <LinkColumn id="footer-products" title={t.products}>
            {mainProducts.map((flour) => <li key={flour.slug}><Link href={productHref(flour.slug)}>{flourName(flour, lang)}</Link></li>)}
            <li className={s.all}><Link href={productsHref}>{t.allProducts}<ArrowRight size={16} aria-hidden="true" /></Link></li>
          </LinkColumn>
          <div className={s.contact}>
            <h2 className={s.heading}>{nav.contact}</h2>
            <address>
              <a href={`tel:${c.companyPhoneValue.replace(/[^+\d]/g, '')}`}><Phone aria-hidden="true" />{c.companyPhoneValue}</a>
              <a href={`mailto:${c.email}`}><Mail aria-hidden="true" />{c.email}</a>
              <p><MapPin aria-hidden="true" /><span>{c.address}</span></p>
              <a className={s.map} href={contactMapHref} target="_blank" rel="noopener noreferrer">{t.viewOnMap}<ArrowUpRight size={15} aria-hidden="true" /></a>
            </address>
            <div className={s.hours}>
              <Clock aria-hidden="true" />
              <div>
                <h3>{t.hours}</h3>
                <p>{t.weekdays}<br />{t.weekdayHours}<br />{t.sunday}</p>
              </div>
              <LocalTime lang={lang} className={s.clockInline} />
            </div>
          </div>
        </div>
        <div className={s.bottom}>
          <p>© {new Date().getFullYear()} {t.copyright} {t.rights} <Link href={privacyHref(lang)}>{privacy[lang].metaTitle}</Link></p>
          <button type="button" className={s.top} onClick={toTop} aria-label={t.toTop} title={t.toTop}>
            <svg className={s.progress} viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" /><circle cx="24" cy="24" r="23" pathLength="1" /></svg>
            <ArrowUp size={19} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
