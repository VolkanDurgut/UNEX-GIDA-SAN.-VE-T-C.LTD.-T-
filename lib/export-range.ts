import { products, type Product } from './data';

/** İhracat ürünleri: Ürünlerimiz sayfasındaki altı un ile henüz kendi sayfası olmayan on un.
 *  Kullanım alanları `translations.ts` içindeki `productUse` altındadır (TR + EN). */
export type ExportFlour = Pick<Product, 'name' | 'slug' | 'specs'> & { image: string; food: string; hasPage: boolean };

/** Her unun yanında gösterilen ürün (`public/media/urunler`). */
const foods: Record<string, string> = {
  'biscuit-flour': 'biskuvi',
  'multi-purpose-flour': 'karisik-ekmek',
  'baker-flour': 'baget',
  'baker-plus-flour': 'koy-ekmegi',
  'super-baker-flour': 'tost-ekmegi',
  'noodle-and-pasta-flour': 'makarna',
};

function flour(name: string, food: string, protein: string, gluten: string | null, ash: string): ExportFlour {
  const slug = name.toLowerCase().replaceAll(' ', '-');
  return {
    name,
    slug,
    food,
    image: `/media/cuvallar/${slug}.webp`,
    hasPage: false,
    specs: [
      ['Protein', `%${protein} min.`],
      ...(gluten ? [['Gluten', `%${gluten} min.`] as [string, string]] : []),
      ['Kül', `%${ash} max.`],
      ['Nem', '%14,5 max.'],
    ],
  };
}

const flours: ExportFlour[] = [
  ...products.map(({ name, slug, specs, image }) => ({ name, slug, specs, image: image!, food: foods[slug], hasPage: true })),
  flour('Pizza Flour', 'pizza', '12', '30', '0,50'),
  flour('Chapati Flour', 'yufka', '11', '26', '0,65'),
  flour('Croissant Flour', 'kruvasan', '13', '32', '0,50'),
  flour('Cake Flour', 'kek', '9,5', '25,5', '0,85'),
  flour('Baklava Flour', 'baklava', '12', '30', '0,50'),
  flour('Arabic Bread Flour', 'pide-ekmegi', '11', '27,5', '0,65'),
  flour('Paratha Flour', 'paratha', '10,5', '26', '0,65'),
  flour('Kadayif Flour', 'kadayif', '7', '21', '0,55'),
  flour('Tortilla Flour', 'tortilla', '12', '29', '0,75'),
  flour('Whole Wheat Flour', 'tam-bugday', '10,5', null, '2,5'),
];

const order = [
  'multi-purpose-flour', 'baker-flour', 'baker-plus-flour', 'super-baker-flour',
  'pizza-flour', 'arabic-bread-flour', 'chapati-flour', 'tortilla-flour',
  'paratha-flour', 'whole-wheat-flour', 'croissant-flour', 'cake-flour',
  'biscuit-flour', 'baklava-flour', 'kadayif-flour', 'noodle-and-pasta-flour',
];

export const exportRange = order.map((slug) => flours.find((f) => f.slug === slug)!);
