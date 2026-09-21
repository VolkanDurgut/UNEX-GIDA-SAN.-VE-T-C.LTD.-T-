'use client';

import { createContext, useContext, useRef, useState, type MutableRefObject, type ReactNode } from 'react';

/**
 * Sayfa geçişi sırasında navbar'daki GERÇEK logoyu gizleyip, onun yerine
 * PageTransition'ın merkeze/geri "uçurduğu" bir kopyasını göstermek için
 * Header ve PageTransition bileşenleri arasında paylaşılan tek bir durum.
 * İkisi de aynı ağacın altında (bkz. app/layout.tsx) olduğu için basit
 * bir Context yeterli — ayrı bir state yönetim kütüphanesine gerek yok.
 *
 * `skipNextTransitionRef`: TR/EN dil değiştirme linkleri gibi, sayfanın
 * OLDUĞU YERDE anında güncellenmesi istenen geçişler için — tıklanan link
 * bu ref'i true yapar, PageTransition bir sonraki pathname değişiminde
 * bunu görüp uçan logo animasyonunu tamamen atlar (ref kullanıyoruz,
 * state değil — böylece navigasyon başlamadan önce senkron olarak
 * okunabiliyor, ekstra re-render veya zamanlama riski olmuyor).
 */
const TransitionContext = createContext<{
  isTransitioning: boolean;
  setIsTransitioning: (value: boolean) => void;
  skipNextTransitionRef: MutableRefObject<boolean>;
}>({
  isTransitioning: false,
  setIsTransitioning: () => {},
  skipNextTransitionRef: { current: false },
});

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const skipNextTransitionRef = useRef(false);
  return (
    <TransitionContext.Provider value={{ isTransitioning, setIsTransitioning, skipNextTransitionRef }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  return useContext(TransitionContext);
}