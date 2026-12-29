'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from '@/lib/motion';
import { useTransition } from '@/components/transition-context';

/**
 * Next.js'in özel dosya kuralı: layout.tsx'in aksine, her sayfa
 * geçişinde YENİDEN mount olur — bu yüzden "initial" animasyonu her
 * navigasyonda tekrar tetiklenir. Sadece {children} (sayfa içeriği)
 * sarmalanıyor; Header/Footer (layout.tsx'te) etkilenmez, sabit kalır.
 * Teknik, UnexLidas projesindeki app/[lang]/template.tsx'ten uyarlanmıştır.
 *
 * TR/EN dil değiştirme linkleri (header.tsx) `skipNextTransitionRef`'i
 * true yapıyor ki sayfa olduğu yerde ANINDA güncellensin (bkz.
 * page-transition.tsx'teki aynı kontrol, uçan logo için). Bu bileşen o
 * ref'i BURADA, render sırasında (bir useEffect içinde DEĞİL) senkron
 * olarak okuyor — çünkü blur+fade `initial`/`animate` üzerinden mount
 * anında başlıyor; bir effect'te kontrol edilseydi ilk kare zaten
 * boyanmış olurdu ve "yanıp sönme" yine görünürdü. Ref'i sıfırlama işini
 * page-transition.tsx zaten aynı navigasyon için yapıyor; burada sadece
 * okunuyor, tekrar sıfırlanmıyor.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const { skipNextTransitionRef } = useTransition();

  // Bu ref'in BURADA, render sırasında senkron okunması kasıtlı (bkz.
  // yukarıdaki açıklama ve transition-context.tsx) — state değil ref
  // kullanılmasının sebebi de zaten bu senkron okumayı mümkün kılmak.
  // Azaltılmış harekette sarmalayıcı yine çizilir, yalnızca süre sıfırdır: sunucu ve tarayıcı
  // çıktısı aynı kalır (React hidrasyon hatası 418).
  // eslint-disable-next-line react-hooks/refs
  if (skipNextTransitionRef.current) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}