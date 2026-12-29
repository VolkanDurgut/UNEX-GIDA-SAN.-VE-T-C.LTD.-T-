import type { Metadata } from 'next';
import { flourName, formatSpec, products, type Product } from './data';
import { premiumContent } from './premium-content';
import { privacy } from './privacy';
import { productCopy } from './product-copy';
import { translations, type Lang } from './translations';

export const siteUrl = 'https://www.unex.com.tr';

/** Arama sonucunda görünen başlık ve açıklama; sayfanın görünen metnini değiştirmez. İngilizce başlıklar alıcıların
 *  aradığı ifadeyle başlar ("wheat flour supplier/exporter Turkey"). Başlık en çok ~60, açıklama ~155 harf. */
type Entry = { path: string; title: string; description: string };
type Page = { image?: 'genel' | 'urunler' | 'katalog' | 'hakkimizda'; tr: Entry; en: Entry };

export const pages = {
  home: {
    tr: { path: '/', title: 'Unex Gıda | Buğday Unu Üretimi ve İhracatı', description: '30 yılı aşkın deneyimle 1 milyon tonun üzerinde buğday unu üreten, 50’den fazla ülkeye ihracat yapan buğday unu üreticisi ve ihracatçısı.' },
    en: { path: '/en', title: 'Wheat Flour Supplier and Exporter, Turkey | Unex Gıda', description: 'Turkish wheat flour manufacturer and exporter: flour for bakeries and industry, 700 metric tons of daily capacity, exports to 50+ countries.' },
  },
  about: {
    image: 'hakkimizda',
    tr: { path: '/hakkimizda', title: 'Hakkımızda', description: '30 yılı aşkın deneyim, 1 milyon tonun üzerinde buğday unu üretimi ve 50’den fazla ülkeye ihracat: Unex Gıda’nın hikâyesi.' },
    en: { path: '/en/about', title: 'About Our Turkish Flour Mill', description: 'Over 30 years in grain trade and wheat flour production, more than 1 million metric tons of flour milled and exports to 50+ countries.' },
  },
  chairman: {
    tr: { path: '/baskanin-mesaji', title: 'Başkan’ın Mesajı', description: 'Unex Gıda Yönetim Kurulu Başkanı Battal Burak Tunçay’ın iş ortaklarına mesajı.' },
    en: { path: '/en/chairmans-message', title: 'A Message from Our Chairman', description: 'A message to our business partners from Battal Burak Tunçay, Chairman of the Board of Unex Gıda.' },
  },
  production: {
    tr: { path: '/uretim', title: 'Üretim ve Kalite', description: 'Unex Gıda’nın kalite, gıda güvenliği, çevre ve helal politikası, üretim ve depolama kapasitesi, belgeleri.' },
    en: { path: '/en/production', title: 'Flour Mill in Turkey: ISO and Halal Quality', description: 'ISO 9001, ISO 22000 and Halal certified wheat flour production in Tekirdağ, Turkey: 700 metric tons a day, 65,000 metric tons of storage.' },
  },
  tour: {
    tr: { path: '/fabrika-turu', title: 'Fabrika Turu', description: 'Buğdayın una yolculuğu: Unex Gıda fabrikasında depolamadan paketlemeye fotoğraf ve videolarla adım adım tur.' },
    en: { path: '/en/factory-tour', title: 'Flour Mill Tour: From Wheat to Flour', description: 'A step-by-step tour of our wheat flour mill in Turkey in photos and videos, from grain storage and milling to packing.' },
  },
  export: {
    tr: { path: '/ihracat', title: 'Un İhracatı', description: '50’den fazla ülkeye buğday unu ihracatı: farklı ürünler için un çeşitleri, günlük 700 ton üretim kapasitesi ve planlı sevkiyat.' },
    en: { path: '/en/export', title: 'Wheat Flour Export from Turkey', description: 'Bulk wheat flour supply from Turkey to 50+ countries: flour for bread, pasta and biscuits, ISO 22000 and Halal certified, packaging on request.' },
  },
  products: {
    image: 'urunler',
    tr: { path: '/urunlerimiz', title: 'Un Çeşitleri', description: 'Ekmeklik, pizzalık, baklavalık, kadayıflık ve bisküvilik un, kek unu, makarna ve erişte unu: Unex Gıda un çeşitleri ve teknik değerleri.' },
    en: { path: '/en/products', title: 'Wheat Flour Types: Bread, Pizza, Biscuit', description: 'Wheat flour for bread, pizza, chapati, tortilla, biscuits, cakes, croissants, pasta and noodles, with protein, gluten, ash and moisture values.' },
  },
  catalog: {
    image: 'katalog',
    tr: { path: '/katalog', title: 'Katalog', description: 'Unex Gıda ürün kataloğunu inceleyin ve indirin: ürün portföyümüz ve uzmanlığımız hakkında ayrıntılı bilgi.' },
    en: { path: '/en/catalog', title: 'Wheat Flour Product Catalog (PDF)', description: 'Browse and download the Unex Gıda flour catalog: product range, technical values and applications of our wheat flours from Turkey.' },
  },
  contact: {
    tr: { path: '/iletisim', title: 'İletişim', description: 'Unex Gıda ile iletişime geçin: Tekirdağ’daki tesisimiz, ihracat ekibimiz, telefon ve e-posta bilgilerimiz.' },
    en: { path: '/en/contact', title: 'Contact Our Flour Export Team', description: 'Request a wheat flour quote from our export team in Tekirdağ, Turkey: phone, WhatsApp, email and message form.' },
  },
  meeting: {
    tr: { path: '/gorusme-planla', title: premiumContent.tr.meeting.metaTitle, description: premiumContent.tr.meeting.metaDescription },
    en: { path: '/en/schedule-a-meeting', title: premiumContent.en.meeting.metaTitle, description: premiumContent.en.meeting.metaDescription },
  },
  privacy: {
    tr: { path: '/kvkk', title: privacy.tr.metaTitle, description: privacy.tr.metaDescription },
    en: { path: '/en/privacy', title: privacy.en.metaTitle, description: privacy.en.metaDescription },
  },
} satisfies Record<string, Page>;

const brand = (title: string) => (title.includes('Unex Gıda') ? title : `${title} | Unex Gıda`);

/** Dil karşılıkları. Türkçe ve İngilizce dışındaki alıcılara arama motoru İngilizce sayfayı gösterir (`x-default`). */
export const alternates = (tr: string, en: string) => ({ 'tr-TR': tr, en, 'x-default': en });

function build(lang: Lang, { path, title, description }: Entry, other: { tr: string; en: string }, image: { url: string; width: number; height: number }): Metadata {
  const full = brand(title);
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, languages: alternates(other.tr, other.en) },
    openGraph: { type: 'website', siteName: 'Unex Gıda', locale: lang === 'en' ? 'en_US' : 'tr_TR', url: path, title: full, description, images: [{ ...image, alt: title }] },
    twitter: { card: 'summary_large_image', title: full, description, images: [image.url] },
  };
}

export function pageMeta(key: keyof typeof pages, lang: Lang): Metadata {
  const page: Page = pages[key];
  return build(lang, page[lang], { tr: page.tr.path, en: page.en.path }, { url: `/media/paylasim/${page.image ?? 'genel'}.jpg`, width: 1200, height: 630 });
}

export const productPath = (slug: string, lang: Lang) => `${pages.products[lang].path}/${slug}`;

/** Ürün sayfası: alıcının aradığı ad, kullanım alanı ve teknik değerler arama sonucunda görünür. */
export function productMeta(product: Product, lang: Lang): Metadata {
  const { slug, name, specs } = product;
  const labels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};
  const values = specs.map(([label, value]) => `${labels[label] ?? label} ${formatSpec(value, lang)}`).join(', ');
  const uses = productCopy[lang][slug].uses;
  const entry = {
    path: productPath(slug, lang),
    title: lang === 'en' ? `${name}: Wheat Flour Supplier, Turkey` : `${flourName(product, lang)} (${name})`,
    description: lang === 'en' ? `${name} from Turkey. Uses: ${uses.toLowerCase()}. ${values}` : `${flourName(product, lang)}. ${uses}. ${values}`,
  };
  return build(lang, entry, { tr: productPath(slug, 'tr'), en: productPath(slug, 'en') }, { url: '/media/paylasim/urunler.jpg', width: 1200, height: 630 });
}

/** Arama sonucunda adresin yerine sayfa yolu görünür: Ana sayfa › Un çeşitleri › Pizzalık Un. */
export function productTrail(product: Product, lang: Lang) {
  const steps: [string, string][] = [
    [translations[lang].nav.home, pages.home[lang].path],
    [translations[lang].nav.products, pages.products[lang].path],
    [flourName(product, lang), productPath(product.slug, lang)],
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${siteUrl}${path === '/' ? '' : path}` })),
  };
}

export const productParams = () => products.map(({ slug }) => ({ slug }));
