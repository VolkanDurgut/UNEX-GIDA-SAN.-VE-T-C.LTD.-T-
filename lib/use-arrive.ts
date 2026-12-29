import { useEffect, type RefObject } from 'react';

/**
 * Bölüm girişi: öğe ekranın altındayken `data-arrive="wait"`, ekrana girince `"in"` olur; hareket CSS'tedir.
 * Betik yoksa, azaltılmış hareket seçiliyse ya da öğe zaten ekrandaysa hiçbir şey gizlenmez.
 * `eager`: sayfa açılırken ekranda olan öğe de oynar (sayfa zaten yumuşakça belirir).
 * `line`: ekranın altından bu kadar içeri girince başlar (%). `setup` bekleme anında bir kez çağrılır (ölçü almak için).
 */
export function useArrive(ref: RefObject<HTMLElement | null>, line = 20, setup?: (node: HTMLElement) => void, eager = false) {
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { top, bottom } = node.getBoundingClientRect();
    if (top < innerHeight) {
      if (!eager || bottom < 0) return;
      setup?.(node);
      node.dataset.arrive = 'in';
      return () => { delete node.dataset.arrive; };
    }
    node.dataset.arrive = 'wait';
    const observer = new IntersectionObserver(([entry]) => {
      // Hızlı kaydırmada bölüm geçilmiş olsa da yazı gizli kalmaz.
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      setup?.(node);
      node.dataset.arrive = 'in';
      observer.disconnect();
    }, { rootMargin: `0px 0px -${line}% 0px` });
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.arrive;
    };
    // `setup` sabit bir işlevdir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, line, eager]);
}
