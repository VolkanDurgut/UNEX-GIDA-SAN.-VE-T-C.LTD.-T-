/** Ürünlerimiz sayfasındaki filtre kategorileri (Faz 69). Yalnızca ürün
 *  açıklamalarında zaten yazan kullanım alanlarından türetildi — yeni bir
 *  ürün/iddia eklenmedi. Yeni bir kategori eklerken `translations.ts`
 *  içindeki `products.categories` (TR+EN) de güncellenmeli. */
export type ProductCategory = 'biscuit' | 'bread' | 'pasta' | 'general';

export const productCategories: ProductCategory[] = ['biscuit', 'bread', 'pasta', 'general'];

export type Product = {
  name: string;
  slug: string;
  category: ProductCategory;
  use: string;
  image?: string;
  description: string;
  specs: [string, string][];
  /** Çuval ağırlığı (kg), katalogdaki gibi. */
  weight: number;
};

/** Teknik değerler Türkçe biçimde tutulur ('%9,5 min.'); İngilizcede '9.5% min.' yazılır. */
export function formatSpec(value: string, lang: 'tr' | 'en') {
  return lang === 'tr' ? value : value.replace(/^%([\d,]+)/, (_, n: string) => `${n.replace(',', '.')}%`);
}

/** Güncel belgeler. Yenilendiğinde `valid` tarihini belgeye göre güncelleyin. */
export const certificates = [
  { file: 'iso-9001', name: { tr: 'ISO 9001', en: 'ISO 9001' }, edition: '2015', label: { tr: 'Kalite Yönetimi', en: 'Quality Management' }, valid: '2027-09-12' },
  { file: 'iso-22000', name: { tr: 'ISO 22000', en: 'ISO 22000' }, edition: '2018', label: { tr: 'Gıda Güvenliği', en: 'Food Safety' }, valid: '2027-09-12' },
  { file: 'iso-14001', name: { tr: 'ISO 14001', en: 'ISO 14001' }, edition: '2015', label: { tr: 'Çevre Yönetimi', en: 'Environmental Management' }, valid: '2027-09-12' },
  { file: 'iso-10002', name: { tr: 'ISO 10002', en: 'ISO 10002' }, edition: '2018', label: { tr: 'Müşteri Memnuniyeti', en: 'Customer Satisfaction' }, valid: '2027-09-12' },
  { file: 'helal', name: { tr: 'Helal', en: 'Halal' }, edition: 'OIC/SMIIC 1', label: { tr: 'Uygunluk Belgesi', en: 'Certificate of Compliance' }, valid: '2028-01-26' },
];

export const products: Product[] = [
  {
    name: 'Biscuit Flour',
    slug: 'biscuit-flour',
    weight: 25,
    category: 'biscuit',
    use: 'Bisküvi ve kurabiye',
    image: '/biscuit-flour.png',
    description: 'Lezzetin unu. Bisküvi, gofret, kek, samosa ve anjera ekmeği üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%9,5 min.'],
      ['Gluten', '%22 min.'],
      ['Kül', '%0,65 max.'],
      ['Nem', '%14 max.'],
    ],
  },
  {
    name: 'Multi-Purpose Flour',
    slug: 'multi-purpose-flour',
    weight: 25,
    category: 'general',
    use: 'Kek, hamur işi, chapati ve roti',
    image: '/multi-purpose-flour.png',
    description: 'Çok yönlü kullanım alanına sahiptir. Kek, hamur işleri, chapati ve roti ekmeği üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%10,5 min.'],
      ['Gluten', '%25 min.'],
      ['Kül', '%0,65 max.'],
      ['Nem', '%14 max.'],
    ],
  },
  {
    name: 'Baker Flour',
    slug: 'baker-flour',
    weight: 50,
    category: 'bread',
    use: 'El yapımı ekmek',
    image: '/baker-flour.png',
    description:
      'Kalite ve maliyet dengesini en iyi şekilde sağlayan bir fırıncılık unudur. En çok tercih edilen buğday unumuzdur. Baget, batard ve francala ekmeği üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%11,5 min.'],
      ['Gluten', '%27 min.'],
      ['Kül', '%0,65 max.'],
      ['Nem', '%14 max.'],
    ],
  },
  {
    name: 'Baker Plus Flour',
    slug: 'baker-plus-flour',
    weight: 50,
    category: 'bread',
    use: 'Özel ekmek çeşitleri',
    image: '/baker-plus-flour.png',
    description:
      'Fırınlar için yüksek kalite ve yüksek performanslı bir buğday unudur. Baget, batard ve francala ekmeği üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%12,5 min.'],
      ['Gluten', '%29 min.'],
      ['Kül', '%0,60 max.'],
      ['Nem', '%14 max.'],
    ],
  },
  {
    name: 'Super Baker Flour',
    slug: 'super-baker-flour',
    weight: 50,
    category: 'bread',
    use: 'Profesyonel fırıncılık',
    image: '/super-baker-flour.png',
    description:
      'Daha yüksek verim için özel olarak tasarlanmış sert buğday unudur. Hamburger ekmeği, tost ekmeği ve beyaz somun üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%13,0 min.'],
      ['Gluten', '%32 min.'],
      ['Kül', '%0,55 max.'],
      ['Nem', '%14 max.'],
    ],
  },
  {
    name: 'Noodle and Pasta Flour',
    slug: 'noodle-and-pasta-flour',
    weight: 25,
    category: 'pasta',
    use: 'Makarna ve erişte',
    image: '/noodle-and-pasta-flour.png',
    description: 'Sofranızdaki lezzet. Son ürüne mükemmel bir renk kazandırır. Noodle ve makarna üretiminde kullanılabilir.',
    specs: [
      ['Protein', '%13,5 min.'],
      ['Gluten', '%32 min.'],
      ['Kül', '%0,55 max.'],
      ['Nem', '%14 max.'],
    ],
  },
];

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