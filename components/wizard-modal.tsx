'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

type WizardModalProps = {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  closeLabel?: string;
  manageFocus?: boolean;
  /** İsteğe bağlı ek sınıf — varsayılan (geniş) panel yerine kompakt bir
   *  panel isteyen formlar için (ör. Fiyat Teklifi sihirbazı, Faz 71). */
  panelClassName?: string;
  children: ReactNode;
};

// Portal'ın yalnızca istemci tarafında (document mevcutken) render edilmesini
// sağlamak için: sunucu anlık görüntüsü false, istemci anlık görüntüsü true
// döner — dışarıdan hiç değişmeyeceği için subscribe boş bir no-op'tur.
// useState + useEffect ile aynı sonucu verir ama effect içinde senkron
// setState çağırmadığından react-hooks/set-state-in-effect kuralını ihlal
// etmez.
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/** Genel amaçlı, temaya uygun modal kabuğu — hangi form olduğunu bilmez,
 *  sadece arka plan karartma, açılış/kapanış animasyonu, ESC/backdrop ile
 *  kapatma ve sayfa kaydırmasını kilitleme işini yapar. İçerik (vitrin +
 *  wizard adımları) her formun kendi bileşeninde (örn. ContactFormWizard)
 *  tanımlanır, böylece Geri Bildirim ve İş Müracaat formları da aynı
 *  kabuğu kullanarak kendi adım mantıklarını kurabilir.
 *
 *  React Portal ile doğrudan document.body'ye render edilir: sayfadaki
 *  herhangi bir üst öğe (ör. bir <Reveal> motion.div'i) Framer Motion'ın
 *  eklediği inline transform yüzünden yeni bir CSS "containing block"
 *  oluşturursa, position:fixed olan bu modal artık o üst öğeye göre değil
 *  gerçek viewport'a göre konumlanır — özellikle mobilde bu olmadan modal
 *  ekran dışına kayabiliyordu. */
export function WizardModal({ isOpen, onClose, ariaLabel, closeLabel = 'Kapat', manageFocus = false, panelClassName, children }: WizardModalProps) {
  const mounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mounted || !isOpen || !manageFocus) return;
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [ariaLabel, isOpen, manageFocus, mounted]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !manageFocus || !panelRef.current) return;

      const panel = panelRef.current;
      const controls = Array.from(panel.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex]',
      )).filter((element) => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0);
      const edge = event.shiftKey ? controls.at(-1) : controls[0];
      const boundary = event.shiftKey ? controls[0] : controls.at(-1);
      if (edge && (!panel.contains(document.activeElement) || document.activeElement === boundary)) {
        event.preventDefault();
        edge.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, manageFocus, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="wizard-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            className={`wizard-panel${panelClassName ? ` ${panelClassName}` : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="wizard-close" onClick={onClose} aria-label={closeLabel}>
              <X size={20} aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
