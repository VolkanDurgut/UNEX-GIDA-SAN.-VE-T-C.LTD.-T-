import type { Lang } from './translations';

/** `title` iki parçadır: lacivert | altın. `uses` kullanım alanlarının tam listesidir. */
export type ProductCopy = { title: [string, string]; text: string; uses: string };

/** İlk altı unun metni UNEX kataloğundandır. Diğer unlarda yalnızca kullanım alanı yazar;
 *  hamur davranışı gibi bilgiler laboratuvardan gelmeden eklenmez. */
export const productCopy: Record<Lang, Record<string, ProductCopy>> = {
  tr: {
    'multi-purpose-flour': {
      title: ['Birden fazla uygulama için', 'çok yönlü performans'],
      text: 'Geniş bir fırıncılık ve geleneksel ürün yelpazesi için tasarlanmış, dengeli ve çok amaçlı bir buğday unudur. Farklı üretim yöntemlerinde tutarlı hamur işleme, stabil yapı ve güvenilir pişirme performansı sağlar.',
      uses: 'Kek, pastacılık ürünleri, chapati, roti ve genel amaçlı fırıncılık',
    },
    'baker-flour': {
      title: ['Dengeli kalite ve', 'maliyet verimliliği'],
      text: 'Günlük ekmek üretimi için geliştirilmiş, maliyet ve performans dengesi optimize edilmiş bir fırıncılık unudur. Tutarlı hacim, iyi iç yapı ve stabil fermantasyon toleransı sağlar.',
      uses: 'Baget, batard, francala ve standart fırın ekmekleri',
    },
    'baker-plus-flour': {
      title: ['Profesyonel fırınlar için', 'yüksek performans'],
      text: 'Zorlu üretim hatları için geliştirilmiş premium bir fırıncılık unudur. Güçlü hamur stabilitesi, yüksek fermantasyon toleransı ve tutarlı nihai ürün hacmi sağlar.',
      uses: 'Baget, batard, francala ve artizan tarzı ekmekler',
    },
    'super-baker-flour': {
      title: ['Maksimum verim ve', 'homojen yapı'],
      text: 'Yüksek su kaldırma kapasitesi ve makinede kolay işlenme sunan, özel formüle edilmiş sert buğday unudur. Üretim verimliliğini artırırken tutarlı kaliteyi korumak üzere tasarlanmıştır.',
      uses: 'Hamburger ekmeği, tost ekmeği ve beyaz somun',
    },
    'biscuit-flour': {
      title: ['Lezzet, doku ve', 'homojen renk'],
      text: 'Bisküvi, gofret ve şekerleme uygulamaları için geliştirilmiş yumuşak buğday unudur. Son üründe yayılma kontrolü, hafif doku ve hoş bir aroma profili sağlar.',
      uses: 'Bisküvi, gofret, kek, samosa ve injera ekmeği',
    },
    'noodle-and-pasta-flour': {
      title: ['Renk stabilitesi ve', 'güçlü gluten yapısı'],
      text: 'Renk koruması ve sıkı bir doku sağlayan yüksek proteinli buğday unudur. Güçlü gluten yapısı ve temiz kesim performansı gerektiren ürünler için uygundur.',
      uses: 'Makarna, erişte, noodle ve özel hamur ürünleri',
    },
    'pizza-flour': { title: ['Pizza hamuru', 'için un'], text: 'Pizza hamuru üretimi için buğday unudur. Formülasyon, fırının ve üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Pizza hamuru ve pizza tabanı' },
    'arabic-bread-flour': { title: ['Arap ekmeği', 'için un'], text: 'Arap ekmeği üretimi için buğday unudur. Formülasyon, fırının ve üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Arap ekmeği ve benzeri yassı ekmekler' },
    'chapati-flour': { title: ['Chapati ve roti', 'için un'], text: 'Chapati ve roti ekmeği üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Chapati ve roti ekmeği' },
    'tortilla-flour': { title: ['Tortilla ve dürüm', 'için un'], text: 'Tortilla ve dürüm ekmeği üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Tortilla ve dürüm ekmeği' },
    'paratha-flour': { title: ['Katmanlı ekmek', 'için un'], text: 'Paratha gibi katmanlı yassı ekmeklerin üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Paratha ve katmanlı yassı ekmekler' },
    'whole-wheat-flour': { title: ['Tam buğday ekmeği', 'için un'], text: 'Tam buğday ekmeği üretimi için tam buğday unudur. Formülasyon, fırının ve üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Tam buğday ekmeği' },
    'croissant-flour': { title: ['Kruvasan hamuru', 'için un'], text: 'Kruvasan hamuru üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Kruvasan hamuru' },
    'cake-flour': { title: ['Kek ve pandispanya', 'için un'], text: 'Kek ve pandispanya üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Kek ve pandispanya' },
    'baklava-flour': { title: ['Baklava yufkası', 'için un'], text: 'Baklava yufkası üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Baklava yufkası' },
    'kadayif-flour': { title: ['Tel kadayıf', 'için un'], text: 'Tel kadayıf üretimi için buğday unudur. Formülasyon, üretim hattının ihtiyacına göre uyarlanabilir.', uses: 'Tel kadayıf' },
  },
  en: {
    'multi-purpose-flour': {
      title: ['Versatile performance for', 'multiple applications'],
      text: 'A balanced all-purpose wheat flour designed for a wide range of bakery and traditional products. It delivers consistent dough handling, stable structure and reliable baking performance across different production methods.',
      uses: 'Cakes, pastries, chapati, roti and general-purpose baking',
    },
    'baker-flour': {
      title: ['Balanced quality and', 'cost efficiency'],
      text: 'A cost-performance optimized bakery flour designed for daily bread production. It ensures consistent volume, good crumb structure and stable fermentation tolerance.',
      uses: 'Baguette, batard, francala and standard bakery breads',
    },
    'baker-plus-flour': {
      title: ['High performance for', 'professional bakeries'],
      text: 'A premium bakery flour developed for demanding production lines. It provides strong dough stability, high fermentation tolerance and consistent final product volume.',
      uses: 'Baguette, batard, francala and artisan-style breads',
    },
    'super-baker-flour': {
      title: ['Maximum yield and', 'uniform structure'],
      text: 'A specially formulated hard wheat flour offering high water absorption and excellent machinability. It is designed to increase production efficiency while maintaining consistent quality.',
      uses: 'Hamburger buns, toast bread and white loaf bread',
    },
    'biscuit-flour': {
      title: ['Designed for taste, texture', 'and uniform color'],
      text: 'A soft wheat flour developed for biscuit, wafer and confectionery applications. It provides spread control, a light texture and a pleasant taste profile in finished products.',
      uses: 'Biscuits, wafers, cakes, samosa and injera bread',
    },
    'noodle-and-pasta-flour': {
      title: ['Color stability and', 'strong gluten structure'],
      text: 'A high-protein wheat flour offering color retention and a firm texture. It suits products that require strong gluten and clean cutting performance.',
      uses: 'Pasta, noodles and specialty dough products',
    },
    'pizza-flour': { title: ['Flour for', 'pizza dough'], text: 'A wheat flour for pizza dough production. The formulation can be adapted to the needs of the bakery and the production line.', uses: 'Pizza dough and pizza bases' },
    'arabic-bread-flour': { title: ['Flour for', 'Arabic bread'], text: 'A wheat flour for Arabic bread production. The formulation can be adapted to the needs of the bakery and the production line.', uses: 'Arabic bread and similar flatbreads' },
    'chapati-flour': { title: ['Flour for', 'chapati and roti'], text: 'A wheat flour for chapati and roti bread production. The formulation can be adapted to the needs of the production line.', uses: 'Chapati and roti bread' },
    'tortilla-flour': { title: ['Flour for', 'tortillas and wraps'], text: 'A wheat flour for tortilla and wrap production. The formulation can be adapted to the needs of the production line.', uses: 'Tortillas and wraps' },
    'paratha-flour': { title: ['Flour for', 'layered flatbread'], text: 'A wheat flour for paratha and other layered flatbreads. The formulation can be adapted to the needs of the production line.', uses: 'Paratha and layered flatbreads' },
    'whole-wheat-flour': { title: ['Flour for', 'whole wheat bread'], text: 'A whole wheat flour for whole wheat bread production. The formulation can be adapted to the needs of the bakery and the production line.', uses: 'Whole wheat bread' },
    'croissant-flour': { title: ['Flour for', 'croissant dough'], text: 'A wheat flour for croissant dough production. The formulation can be adapted to the needs of the production line.', uses: 'Croissant dough' },
    'cake-flour': { title: ['Flour for', 'cakes and sponges'], text: 'A wheat flour for cake and sponge production. The formulation can be adapted to the needs of the production line.', uses: 'Cakes and sponges' },
    'baklava-flour': { title: ['Flour for', 'baklava pastry'], text: 'A wheat flour for baklava pastry sheet production. The formulation can be adapted to the needs of the production line.', uses: 'Baklava pastry sheets' },
    'kadayif-flour': { title: ['Flour for', 'shredded kadayif'], text: 'A wheat flour for shredded kadayif pastry production. The formulation can be adapted to the needs of the production line.', uses: 'Shredded kadayif pastry' },
  },
};
