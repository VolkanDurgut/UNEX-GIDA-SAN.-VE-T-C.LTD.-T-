/**
 * Sitenin marka animasyon eğrisi (custom cubic-bezier, "ease-out expo"
 * benzeri bir his verir). Önceden `motion-primitives.tsx`, `together.tsx`,
 * `header.tsx` ve `product-preview.tsx` içinde birbirinden habersiz 4 ayrı
 * yerde tanımlıydı — artık tek kaynak burası. Marka animasyon hissi
 * değiştirilmek istendiğinde tek bir yerden güncellenir.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;

/* --- Hareket dili (Faz 75) ---------------------------------------------
   Tek kaynak. CSS karşılıkları globals.css :root'ta (--ease-out,
   --duration-*) — ikisi birlikte güncellenir.
   DURATION.fast  : arayüz mikro geçişleri (hover, odak) — CSS --duration-fast
   DURATION.base  : giriş animasyonları (kart, kart içi öğe)
   DURATION.slow  : bölüm/blok girişi (Reveal)
   RISE           : "yukarıdan yerine oturma" mesafesi (px). Önceki 56px
                    ince/B2B için fazla belirgindi.
   STAGGER        : kardeş öğeler arası gecikme (sn). */
export const DURATION = { fast: 0.25, base: 0.6, slow: 0.9 } as const;
export const RISE = 40;
export const STAGGER = 0.12;