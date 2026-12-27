import type { Lang } from './translations';

export const CATALOG_PDF = '/unex-gida-katalog.pdf';

// Kataloğun 11 sayfası: kapaklar tek, iç sayfalar çift yapraktır. Yaprak görselleri `public/media/katalog/00..19.webp` (PDF'ten 226 dpi).
// Adlar kataloğun kendi başlıklarından kısaltılmıştır.
export const catalogPages: { leaves: number[]; name: Record<Lang, string> }[] = [
  { leaves: [0], name: { tr: 'Kapak', en: 'Cover' } },
  { leaves: [1, 2], name: { tr: 'Biz Kimiz', en: 'Who We Are' } },
  { leaves: [3, 4], name: { tr: 'Deneyim', en: 'Experience' } },
  { leaves: [5, 6], name: { tr: 'Üretim Tesisi', en: 'Milling Facility' } },
  { leaves: [7, 8], name: { tr: 'Hijyen ve Gıda Güvenliği', en: 'Hygiene and Food Safety' } },
  { leaves: [9, 10], name: { tr: 'Kalite Kontrol', en: 'Quality Control' } },
  { leaves: [11, 12], name: { tr: 'Ürünlerimiz', en: 'Product Portfolio' } },
  { leaves: [13, 14], name: { tr: 'Özel Çözümler', en: 'Tailor-Made Solutions' } },
  { leaves: [15, 16], name: { tr: 'Performans ve İhracat', en: 'Performance and Export' } },
  { leaves: [17, 18], name: { tr: 'Sertifikalar ve Taahhüt', en: 'Certifications and Commitment' } },
  { leaves: [19], name: { tr: 'İletişim', en: 'Contact' } },
];

export const leafSrc = (leaf: number) => `/media/katalog/${String(leaf).padStart(2, '0')}.webp`;
