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
import { ArrowUpRight, CalendarDays, ChevronDown, ExternalLink, FileText, Menu, X } from 'lucide-react';
import { EASE } from '@/lib/motion';
import { useTransition } from './transition-context';
import { translations } from '@/lib/translations';
import { WizardModal } from './wizard-modal';
import { QuoteWizard } from './quote-wizard';
import { premiumContent, meetingHref } from '@/lib/premium-content';

// Türkçe sayfaların EN karşılığı henüz yayınlanmadığı sürece nav linki
// mevcut Türkçe adrese düşer (fallback). İlgili sayfanın İngilizcesi
// yayına girdiğinde sadece o satırdaki href güncellenecek.
const navItemsTr = [
  { href: '/', key: 'home' as const },
  { href: '/hakkimizda', key: 'about' as const },
  { href: '/urunlerimiz', key: 'products' as const },
  { href: '/katalog', key: 'catalog' as const },
];

// "Kurumsal" açılır menüsü (Üretim + Kalitemiz + İhracat). Navbar sırası:
// Anasayfa · Kurumsal ▾ · Hakkımızda · Ürünlerimiz · Katalog.
const corporateItemsTr = [
  { href: '/kalitemiz', key: 'quality' as const },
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
  { href: '/en/catalog', key: 'catalog' as const },
];

const corporateItemsEn = [
  { href: '/en/quality', key: 'quality' as const },
  { href: '/en/export', key: 'export' as const },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [homeScrolled, setHomeScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [corporateOpen, setCorporateOpen] = useState(false);
  const corporateRef = useRef<HTMLDivElement>(null);
  const corporateButtonRef = useRef<HTMLButtonElement>(null);
  // Fare üzerine gelince açılma (yalnızca masaüstünde, fare imleciyle): menü
  // "hover ile açıldı" ise tıklama onu KAPATMAZ, açık tutar (sabitler); kapanma
  // için kısa bir gecikme, fare düğmeyle kart arasında geçerken menünün
  // titremesini önler.
  const openedByHover = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { isTransitioning, skipNextTransitionRef } = useTransition();
  const reduceMotion = useReducedMotion();

  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const lang = isEnglish ? 'en' : 'tr';
  const t = translations[lang].nav;
  const navItems = (isEnglish ? navItemsEn : navItemsTr).map((item) => ({
    href: item.href,
    label: t[item.key],
  }));
  const corporateItems = [
    isEnglish ? { href: '/en/production', label: 'Production' } : { href: '/uretim', label: 'Üretim' },
    ...(isEnglish ? corporateItemsEn : corporateItemsTr).map((item) => ({
      href: item.href,
      label: t[item.key],
    })),
  ];
  const corporateActive = corporateItems.some((item) => item.href === pathname);
  const homeHref = isEnglish ? '/en' : '/';
  const contactHref = isEnglish ? '/en/contact' : '/iletisim';
  // GÖREV 008/F: Görüşme Planla — Fiyat Teklifi Al'dan AYRI ticari işlev.
  const pm = premiumContent[lang].nav;
  const meetingPath = meetingHref(lang);

  // Sayfa bazında TR <-> EN dil değiştirme haritası. Her yeni sayfanın
  // İngilizce sürümü yayına girdiğinde buraya bir satır (veya ürün detay
  // sayfalarında olduğu gibi bir desen eşleşmesi) eklenecek; henüz
  // eklenmemiş sayfalarda dil değiştirici ilgili dilin anasayfasına düşer.
  const trToEnMap: Record<string, string> = {
    '/': '/en',
    '/hakkimizda': '/en/about',
    '/urunlerimiz': '/en/products',
    '/kalitemiz': '/en/quality',
    '/uretim': '/en/production',
    '/katalog': '/en/catalog',
    '/ihracat': '/en/export',
    '/iletisim': '/en/contact',
    '/gorusme-planla': '/en/schedule-a-meeting',
  };
  const enToTrMap: Record<string, string> = {
    '/en': '/',
    '/en/about': '/hakkimizda',
    '/en/products': '/urunlerimiz',
    '/en/quality': '/kalitemiz',
    '/en/production': '/uretim',
    '/en/catalog': '/katalog',
    '/en/export': '/ihracat',
    '/en/contact': '/iletisim',
    '/en/schedule-a-meeting': '/gorusme-planla',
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

  // "Kurumsal" açılır menüsü: dışarı tıklayınca veya Escape ile kapanır
  // (Escape'te odak düğmeye döner). Bir bağlantıya tıklanınca `closeMenus` kapatır.
  useEffect(() => {
    if (!corporateOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!corporateRef.current?.contains(event.target as Node)) {
        openedByHover.current = false;
        setCorporateOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        openedByHover.current = false;
        setCorporateOpen(false);
        corporateButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [corporateOpen]);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  useEffect(() => () => clearCloseTimer(), []);

  const isDesktopMouse = (event: React.PointerEvent) =>
    event.pointerType === 'mouse' && window.matchMedia('(min-width: 901px)').matches;

  const onCorporatePointerEnter = (event: React.PointerEvent) => {
    if (!isDesktopMouse(event)) return;
    clearCloseTimer();
    if (!corporateOpen) {
      openedByHover.current = true;
      setCorporateOpen(true);
    }
  };

  const onCorporatePointerLeave = (event: React.PointerEvent) => {
    if (!isDesktopMouse(event) || !openedByHover.current) return;
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      openedByHover.current = false;
      setCorporateOpen(false);
    }, 180);
  };

  const onCorporateClick = () => {
    clearCloseTimer();
    if (corporateOpen && openedByHover.current) {
      // Hover ile açılmıştı: tıklama menüyü sabitler (kapatmaz).
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setCorporateOpen((open) => !open);
  };

  const closeMenus = () => {
    clearCloseTimer();
    openedByHover.current = false;
    setMobileOpen(false);
    setCorporateOpen(false);
  };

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
      className={`header header-dark home-float ${transparent ? 'header-transparent' : ''}`}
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
              width={64}
              height={64}
              priority
              className="brand-logo"
              style={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity .15s' }}
            />
          </motion.div>
          <span className="brand-word">
            <b>UNEX</b>
            <small>GIDA</small>
          </span>
        </Link>

        {/* Anasayfada header transparanken (sayfa en üstteyken) menü KAPALI
            durumdaki hamburger ikonu koyu hero fotoğrafının üstünde --navy
            renkte neredeyse görünmüyordu. Menü panelinin kendisi açıkken
            arka planı zaten --cream (açık) olduğu için o an ikon --navy
            kalmalı (X ikonu okunaklı olsun diye) — bu yüzden beyazlığı
            SADECE "transparent header + menü kapalı" durumuna kısıtlıyoruz. */}
        <button
          className="menu-button menu-button-transparent"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setCorporateOpen(false);
            openedByHover.current = false;
          }}
          aria-label={t.menuAria}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`}>
          {navItems.slice(0, 1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              onClick={closeMenus}
            >
              {item.label}
            </Link>
          ))}
          <div
            className="nav-dropdown"
            ref={corporateRef}
            onPointerEnter={onCorporatePointerEnter}
            onPointerLeave={onCorporatePointerLeave}
          >
            <button
              type="button"
              ref={corporateButtonRef}
              className={`nav-link nav-dropdown-toggle ${corporateActive ? 'active' : ''} ${corporateOpen ? 'open' : ''}`}
              aria-expanded={corporateOpen}
              aria-controls="nav-corporate-menu"
              onClick={onCorporateClick}
            >
              {t.corporate} <ChevronDown size={14} aria-hidden="true" />
            </button>
            {corporateOpen && (
              <div className="nav-dropdown-menu" id="nav-corporate-menu">
                {corporateItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-sublink ${pathname === item.href ? 'active' : ''}`}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {navItems.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              onClick={closeMenus}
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
          {/* 008/G-1: Tasarım 2 yerleşimi — İletişim, masaüstünde menünün son öğesi. */}
          <Link
            href={contactHref}
            className={`nav-link nav-contact-inline ${pathname === contactHref ? 'active' : ''}`}
            onClick={closeMenus}
          >
            {t.contact}
          </Link>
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
          <Link href={meetingPath} className="nav-meeting-mobile" onClick={() => setMobileOpen(false)}>
            <CalendarDays size={15} /> {pm.meeting}
          </Link>
          <Link href={contactHref} className="nav-contact nav-contact-mobile" onClick={() => setMobileOpen(false)}>
            {t.contact} <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="header-actions">
          <button type="button" className="nav-quote-desktop" onClick={openQuote} aria-label={t.quoteAria}>
            <FileText size={16} aria-hidden="true" /> <span>{t.quote}</span>
          </button>

          <Link
            href={switchLangHref}
            className="nav-lang-switch"
            aria-label={isEnglish ? 'Türkçe' : 'English'}
            scroll={false}
            onClick={() => {
              skipNextTransitionRef.current = true;
              setMobileOpen(false);
            }}
          >
            <span className={isEnglish ? '' : 'is-current'}>TR</span>
            <i aria-hidden="true" />
            <span className={isEnglish ? 'is-current' : ''}>EN</span>
          </Link>

          <Link href={meetingPath} className="nav-meeting-desktop" aria-label={pm.meetingAria}>
            <CalendarDays size={16} aria-hidden="true" /> <span>{pm.meeting}</span>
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
