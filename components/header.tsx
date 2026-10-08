'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  motion,
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText, Menu, X } from 'lucide-react';
import { EASE } from '@/lib/motion';
import { useTransition } from './transition-context';
import { translations } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { QuoteWizard } from './quote-wizard';

// Türkçe sayfaların EN karşılığı henüz yayınlanmadığı sürece nav linki
// mevcut Türkçe adrese düşer (fallback). İlgili sayfanın İngilizcesi
// yayına girdiğinde sadece o satırdaki href güncellenecek.
const navItemsTr = [
  { href: '/', key: 'home' as const },
  { href: '/hakkimizda', key: 'about' as const },
  { href: '/urunlerimiz', key: 'products' as const },
  { href: '/kalitemiz', key: 'quality' as const },
  { href: '/katalog', key: 'catalog' as const },
  { href: '/ihracat', key: 'export' as const },
];

// Grup şirketimiz Unex Lidas (lisanslı depoculuk, Tekirdağ) — kendi web
// sitesi unexlidas.com.tr'de yayında, bu yüzden dahili bir sayfa değil,
// yeni sekmede açılan dış bağlantı (Faz 60, doğrulandı: 02.10.2026).
const UNEX_LIDAS_URL = 'https://unexlidas.com.tr';

const navItemsEn = [
  { href: '/en', key: 'home' as const },
  { href: '/en/about', key: 'about' as const },
  { href: '/en/products', key: 'products' as const },
  { href: '/en/quality', key: 'quality' as const },
  { href: '/en/catalog', key: 'catalog' as const },
  { href: '/en/export', key: 'export' as const },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [homeScrolled, setHomeScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { isTransitioning, skipNextTransitionRef } = useTransition();
  const reduceMotion = useReducedMotion();

  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const lang = isEnglish ? 'en' : 'tr';
  const t = translations[lang].nav;
  const navItems = (isEnglish ? navItemsEn : navItemsTr).map((item) => ({
    href: item.href,
    label: t[item.key],
  }));
  const homeHref = isEnglish ? '/en' : '/';
  const contactHref = isEnglish ? '/en/contact' : '/iletisim';

  // Sayfa bazında TR <-> EN dil değiştirme haritası. Her yeni sayfanın
  // İngilizce sürümü yayına girdiğinde buraya bir satır (veya ürün detay
  // sayfalarında olduğu gibi bir desen eşleşmesi) eklenecek; henüz
  // eklenmemiş sayfalarda dil değiştirici ilgili dilin anasayfasına düşer.
  const trToEnMap: Record<string, string> = {
    '/': '/en',
    '/hakkimizda': '/en/about',
    '/urunlerimiz': '/en/products',
    '/kalitemiz': '/en/quality',
    '/katalog': '/en/catalog',
    '/ihracat': '/en/export',
    '/iletisim': '/en/contact',
  };
  const enToTrMap: Record<string, string> = {
    '/en': '/',
    '/en/about': '/hakkimizda',
    '/en/products': '/urunlerimiz',
    '/en/quality': '/kalitemiz',
    '/en/catalog': '/katalog',
    '/en/export': '/ihracat',
    '/en/contact': '/iletisim',
  };
  const productSlugTr = pathname.match(/^\/urunlerimiz\/(.+)$/);
  const productSlugEn = pathname.match(/^\/en\/products\/(.+)$/);
  const switchLangHref = isEnglish
    ? (productSlugEn ? `/urunlerimiz/${productSlugEn[1]}` : (enToTrMap[pathname] ?? '/'))
    : (productSlugTr ? `/en/products/${productSlugTr[1]}` : (trToEnMap[pathname] ?? '/en'));

  const isHomepage = pathname === homeHref;

  // <html lang> özniteliğini gerçek sayfa diline göre günceller (SEO ve
  // erişilebilirlik için). Root layout statik olarak "tr" veriyor; /en
  // altındaki sayfalarda bu, tarayıcıda "en" olarak düzeltilir.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!isHomepage) return;
    const onScroll = () => setHomeScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHomepage]);

  // Mobil menü açıkken arkadaki sayfanın scroll edilmesini engeller
  // (UnexLidas projesindeki navbar.tsx'ten uyarlanmıştır) — aksi halde
  // kullanıcı menü panelinin üzerinde parmağını kaydırdığında arkadaki
  // sayfa da hareket ediyor, dikkat dağıtıcı oluyordu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const transparent = isHomepage && !homeScrolled;

  // Fiyat Teklifi sihirbazı (Faz 71). Mobil menüden açılırken önce menü
  // kapanır: menü kapanırken `body.style.overflow` sıfırlanır; modal aynı
  // anda açılırsa kendi "hidden" kilidini bu sıfırlama ezerdi. Menünün
  // kapanma geçişi (0.28s) bittikten sonra açmak sıralamayı garanti eder.
  const openQuote = () => setQuoteOpen(true);
  const openQuoteFromMobile = () => {
    setMobileOpen(false);
    window.setTimeout(openQuote, 60);
  };

  // ===== Scroll ile dönen logo (UnexLidas projesinden uyarlanmıştır) =====
  // Kaydırma miktarına ORANTILI olarak logoyu 3D Y-ekseninde döndürür.
  // Kaydırma durduğunda (150ms hareketsizlik), açıyı en yakın tam tura
  // (360°'nin katı) bir "spring" ile yumuşakça yerleştirip sıfırlar —
  // böylece açı sonsuza kadar büyümez, ve durma anı her zaman görsel
  // olarak "düz" (0°) bir logo ile biter.
  const { scrollY } = useScroll();
  const logoRotateY = useMotionValue(0);
  const lastScrollY = useRef(0);
  const snapTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (reduceMotion) return;

    const delta = latest - lastScrollY.current;
    lastScrollY.current = latest;

    // Anchor linkine atlama gibi büyük/anlık sıçramalarda çılgınca
    // dönmesin diye üst sınır.
    if (Math.abs(delta) > 150) return;

    logoRotateY.set(logoRotateY.get() + delta * 0.8);

    if (snapTimeout.current) clearTimeout(snapTimeout.current);
    snapTimeout.current = setTimeout(() => {
      const currentAngle = logoRotateY.get();
      const targetAngle = Math.round(currentAngle / 360) * 360;
      animate(logoRotateY, targetAngle, { type: 'spring', stiffness: 200, damping: 20 }).then(() => {
        logoRotateY.set(0);
      });
    }, 150);
  });
  // ==========================================================

  return (
    <motion.header
      className={`header ${transparent ? 'header-transparent' : ''}`}
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="container header-inner">
        <Link href={homeHref} className="brand" aria-label={isEnglish ? 'Unex homepage' : 'Unex ana sayfa'} style={{ perspective: 1000 }}>
          <motion.div style={{ rotateY: logoRotateY }}>
            <Image
              src="/logo.png"
              alt="Unex Gıda"
              width={47}
              height={47}
              priority
              className="brand-logo"
              style={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity .15s' }}
            />
          </motion.div>
          <span>UNEX GIDA</span>
        </Link>

        {/* Anasayfada header transparanken (sayfa en üstteyken) menü KAPALI
            durumdaki hamburger ikonu koyu hero fotoğrafının üstünde --navy
            renkte neredeyse görünmüyordu. Menü panelinin kendisi açıkken
            arka planı zaten --cream (açık) olduğu için o an ikon --navy
            kalmalı (X ikonu okunaklı olsun diye) — bu yüzden beyazlığı
            SADECE "transparent header + menü kapalı" durumuna kısıtlıyoruz. */}
        <button
          className={`menu-button ${transparent && !mobileOpen ? 'menu-button-transparent' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={t.menuAria}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={UNEX_LIDAS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link nav-group-company"
            aria-label={t.groupCompanyAria}
            onClick={() => setMobileOpen(false)}
          >
            {t.groupCompany} <ExternalLink size={13} />
          </a>
          <Link
            href={switchLangHref}
            className="nav-link nav-lang-mobile"
            aria-label={isEnglish ? 'Türkçe' : 'English'}
            scroll={false}
            onClick={() => {
              skipNextTransitionRef.current = true;
              setMobileOpen(false);
            }}
          >
            {isEnglish ? 'TR' : 'EN'}
          </Link>
          <button type="button" className="nav-quote-mobile" onClick={openQuoteFromMobile}>
            <FileText size={15} /> {t.quote}
          </button>
          <Link href={contactHref} className="nav-contact nav-contact-mobile" onClick={() => setMobileOpen(false)}>
            {t.contact} <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="header-actions">
          <a
            href={UNEX_LIDAS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link nav-group-company-desktop"
            aria-label={t.groupCompanyAria}
          >
            {t.groupCompany} <ExternalLink size={13} />
          </a>

          <Link
            href={switchLangHref}
            className="nav-link nav-lang-desktop"
            aria-label={isEnglish ? 'Türkçe' : 'English'}
            scroll={false}
            onClick={() => {
              skipNextTransitionRef.current = true;
            }}
          >
            {isEnglish ? 'TR' : 'EN'}
          </Link>

          <button type="button" className="nav-quote-desktop" onClick={openQuote} aria-label={t.quoteAria}>
            {t.quote}
          </button>

          <Link href={contactHref} className="nav-contact nav-contact-desktop">
            {t.contact} <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <WizardModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        ariaLabel={translations[lang].quoteWizard.ariaLabel}
        panelClassName="wizard-panel-compact"
      >
        <QuoteWizard lang={lang} onClose={() => setQuoteOpen(false)} />
      </WizardModal>
    </motion.header>
  );
}