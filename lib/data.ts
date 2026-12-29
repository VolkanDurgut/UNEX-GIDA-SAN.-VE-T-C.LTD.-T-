export type Product = {
  /** İngilizce ad; adres (`slug`) bundan türer. */
  name: string;
  /** Türkçe sayfalarda görünen ad; Türkçe çuvalın üzerinde de bu yazar. */
  nameTr: string;
  slug: string;
  /** Yanında gösterilen, bu unla yapılan ürün: `public/media/urunler/yemek/<food>.webp`. */
  food: string;
  specs: [string, string][];
};

/** Teknik değerler Türkçe biçimde tutulur ('%9,5 min.'); İngilizcede '9.5% min.' yazılır. */
export function formatSpec(value: string, lang: 'tr' | 'en') {
  return lang === 'tr' ? value : value.replace(/^%([\d,]+)/, (_, n: string) => `${n.replace(',', '.')}%`);
}

export const flourName = ({ name, nameTr }: Product, lang: 'tr' | 'en') => (lang === 'tr' ? nameTr : name);

/** Çuval görseli, sayfanın dilinde. `un`: un manzarası kapaklarının ışığındaki hâli. Ağırlık yazmaz (ambalaj isteğe göre). */
export const bagImage = (slug: string, lang: 'tr' | 'en', scene: 'cuval' | 'un' = 'cuval') => `/media/urunler/${scene}/${lang === 'tr' ? 'tr/' : ''}${slug}.webp`;

/** Güncel belgeler. Yenilendiğinde `valid` tarihini belgeye göre güncelleyin. Sıra kullanıcı kararıdır (ana sayfa ve üretim). */
export const certificates = [
  { file: 'iso-22000', name: { tr: 'ISO 22000', en: 'ISO 22000' }, edition: '2018', label: { tr: 'Gıda Güvenliği', en: 'Food Safety' }, valid: '2027-09-12' },
  { file: 'iso-9001', name: { tr: 'ISO 9001', en: 'ISO 9001' }, edition: '2015', label: { tr: 'Kalite Yönetimi', en: 'Quality Management' }, valid: '2027-09-12' },
  { file: 'helal', name: { tr: 'Helal', en: 'Halal' }, edition: 'OIC/SMIIC 1', label: { tr: 'Uygunluk Belgesi', en: 'Certificate of Compliance' }, valid: '2028-01-26' },
  { file: 'iso-14001', name: { tr: 'ISO 14001', en: 'ISO 14001' }, edition: '2015', label: { tr: 'Çevre Yönetimi', en: 'Environmental Management' }, valid: '2027-09-12' },
  { file: 'iso-10002', name: { tr: 'ISO 10002', en: 'ISO 10002' }, edition: '2018', label: { tr: 'Müşteri Memnuniyeti', en: 'Customer Satisfaction' }, valid: '2027-09-12' },
];

function flour(name: string, nameTr: string, food: string, protein: string, gluten: string | null, ash: string, moisture = '14,5'): Product {
  const slug = name.toLowerCase().replaceAll(' ', '-');
  return {
    name,
    nameTr,
    slug,
    food,
    specs: [
      ['Protein', `%${protein} min.`],
      ...(gluten ? [['Gluten', `%${gluten} min.`] as [string, string]] : []),
      ['Kül', `%${ash} max.`],
      ['Nem', `%${moisture} max.`],
    ],
  };
}

/** Ürün gamı. Metinler `lib/product-copy.ts`, kısa kullanım alanları `translations.ts` → `productUse` (TR + EN). */
export const products: Product[] = [
  flour('Multi-Purpose Flour', 'Çok Amaçlı Un', 'cok-amacli', '10,5', '25', '0,65', '14'),
  flour('Baker Flour', 'Ekmeklik Un', 'baget', '11,5', '27', '0,65', '14'),
  flour('Baker Plus Flour', 'Özel Ekmeklik Un', 'koy-ekmegi', '12,5', '29', '0,60', '14'),
  flour('Super Baker Flour', 'Süper Ekmeklik Un', 'tost-ekmegi', '13,0', '32', '0,55', '14'),
  flour('Pizza Flour', 'Pizzalık Un', 'pizza', '12', '30', '0,50'),
  flour('Arabic Bread Flour', 'Arap Ekmeği Unu', 'pide-ekmegi', '11', '27,5', '0,65'),
  flour('Chapati Flour', 'Chapati Unu', 'yufka', '11', '26', '0,65'),
  flour('Tortilla Flour', 'Tortilla Unu', 'tortilla', '12', '29', '0,75'),
  flour('Paratha Flour', 'Paratha Unu', 'paratha', '10,5', '26', '0,65'),
  flour('Whole Wheat Flour', 'Tam Buğday Unu', 'tam-bugday', '10,5', null, '2,5'),
  flour('Croissant Flour', 'Kruvasan Unu', 'kruvasan', '13', '32', '0,50'),
  flour('Cake Flour', 'Kek Unu', 'kek', '9,5', '25,5', '0,85'),
  flour('Biscuit Flour', 'Bisküvilik Un', 'biskuvi', '9,5', '22', '0,65', '14'),
  flour('Baklava Flour', 'Baklavalık Un', 'baklava', '12', '30', '0,50'),
  flour('Kadayif Flour', 'Kadayıflık Un', 'kadayif', '7', '21', '0,55'),
  flour('Noodle and Pasta Flour', 'Makarna ve Erişte Unu', 'makarna', '13,5', '32', '0,55', '14'),
];

/** Ana sayfada ve altbilgide gösterilen unlar. */
export const mainProducts = ['biscuit', 'multi-purpose', 'baker', 'baker-plus', 'super-baker', 'noodle-and-pasta']
  .map((key) => products.find(({ slug }) => slug === `${key}-flour`)!);

export const values = [
  'Yüksek Kaliteli Hammadde',
  'Değirmencilik Sektöründe 30+ Yıllık Deneyim',
  'Modern Teknoloji ve Ekipman',
  'İş ve Risk Yönetimi',
  'Ortaklık ve Destek',
  'Ürün ve Pazar Takibi',
];

export const suppliers = ['ADM', 'Bunge', 'Cargill', 'Louis Dreyfus', 'Glencore', 'Viterra', 'Olam'];

export const stats: { value: number; suffix: Record<'tr' | 'en', string> }[] = [
  { value: 30, suffix: { tr: '+', en: '+' } },
  { value: 1, suffix: { tr: 'milyon+', en: 'million+' } },
  { value: 50, suffix: { tr: '+', en: '+' } },
];