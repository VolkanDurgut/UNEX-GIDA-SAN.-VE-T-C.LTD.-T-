import type { Metadata } from 'next';
import { Inter, Poppins, Caveat } from 'next/font/google';
import './globals.css';
import './inner-pages.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';
import { TransitionProvider } from '@/components/transition-context';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const caveat = Caveat({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-caveat', display: 'swap' });

const siteUrl = 'https://www.unex.com.tr';
const siteName = 'Unex Gıda';
const defaultDescription =
  '30 yılı aşkın deneyimle 1 milyon tonun üzerinde buğday unu üreten, 50\'den fazla ülkeye ihracat yapan buğday unu üreticisi ve ihracatçısı.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Unex Gıda | Buğday Unu Üretimi ve İhracatı',
    template: '%s | Unex Gıda',
  },
  description: defaultDescription,
  keywords: [
    'buğday unu',
    'un ihracatı',
    'un üretici',
    'değirmencilik',
    'Unex Gıda',
    'flour manufacturer Turkey',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    siteName,
    title: 'Unex Gıda | Buğday Unu Üretimi ve İhracatı',
    description: defaultDescription,
    images: [{ url: '/media/paylasim/genel.jpg', width: 1200, height: 630, alt: 'Unex Gıda' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unex Gıda | Buğday Unu Üretimi ve İhracatı',
    description: defaultDescription,
    images: ['/media/paylasim/genel.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteName,
  legalName: 'Unex Gıda San. ve Tic. Ltd. Şti.',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description: defaultDescription,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'İstiklal Mahallesi Cemal Ünlü Saraç Caddesi No:20',
    addressLocality: 'Süleymanpaşa / Tekirdağ',
    addressCountry: 'TR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+90-282-440-08-70',
    contactType: 'customer service',
    email: 'info@unex.com.tr',
    areaServed: 'TR',
    availableLanguage: ['Turkish', 'English'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable} ${caveat.variable}`}>
      <body className="site-shell">
        {/* İngilizce sayfalarda dil, ilk çizimden önce düzelsin ("BİSCUIT" gibi Türkçe büyük harf olmasın). */}
        <script
          dangerouslySetInnerHTML={{ __html: "if(/^\\/en(\\/|$)/.test(location.pathname))document.documentElement.lang='en'" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <TransitionProvider>
          <Header />
          <PageTransition />
          {children}
        </TransitionProvider>
        <Footer />
      </body>
    </html>
  );
}