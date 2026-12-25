'use client';

import { useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';

// Portal'ın yalnızca istemci tarafında (document mevcutken) render edilmesini
// sağlar — bkz. wizard-modal.tsx'teki aynı desen için detaylı açıklama.
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/** İletişim sayfasının ve ana sayfanın sağ alt köşesinde duran WhatsApp Destek Hattı
 *  balonu (Faz 63 revizyonu, 02.10.2026 — kullanıcı önceki "Firma
 *  Bilgileri şeridindeki statik satır" yerine bunu istedi).
 *
 *  - Masaüstünde üzerine gelince (hover) veya klavyeyle odaklanınca
 *    etiket balonu sola doğru açılır; mobilde dokununca doğrudan
 *    wa.me bağlantısı yeni sekmede açılır (etiket balonu mobilde zaten
 *    hover olayı olmadığından görünmez — bu, pop-up tipi WhatsApp
 *    butonlarında standart davranıştır).
 *  - B2B temaya uygun: lucide-react'ta resmi WhatsApp marka ikonu yok,
 *    bu yüzden projenin geri kalanında olduğu gibi MessageCircle genel
 *    ikonu + site renkleri (lacivert/altın) kullanılıyor — tüketiciye
 *    yönelik yeşil "sohbet balonu" tasarımından kaçınılıyor.
 *  - `hidden` prop'u: bir wizard modal açıkken (ContactTabs içinde
 *    openWizard !== null) butonu tamamen kaldırır — iki farklı iletişim
 *    kanalının aynı anda sağ altta üst üste binmesini önler.
 *  - **React Portal ile doğrudan document.body'ye render edilir** (bkz.
 *    wizard-modal.tsx'teki aynı not): bu bileşen `app/template.tsx`
 *    içindeki sayfa geçişi `motion.div`'inin (filter: blur(...) animasyonu)
 *    İÇİNDE render ediliyor — Framer Motion'ın eklediği inline `filter`
 *    stili (dinlenme halinde bile `blur(0px)`) CSS'te `transform` ile
 *    aynı şekilde yeni bir "containing block" oluşturur, bu da
 *    `position:fixed` olan bu butonun gerçek viewport yerine o sayfa
 *    sarmalayıcısına göre konumlanmasına (ve sayfa yüksekliği boyunca
 *    aşağı kaymasına) yol açar. Portal bu sorunu tamamen ortadan
 *    kaldırır çünkü artık o sarmalayıcının DIŞINDA, body'nin doğrudan
 *    çocuğu olarak render edilir. (Playwright ile butonun gerçekten
 *    sağ-alt köşede, ekran dışına taşmadan durduğu doğrulandı.) */
export function WhatsappFloat({ lang, hidden = false, className = '' }: { lang: Lang; hidden?: boolean; className?: string }) {
  const t = translations[lang].contact;
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);

  if (hidden || !mounted) return null;

  return createPortal(
    <div
      className={`whatsapp-float ${className}`.trim()}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        // Panel içinde (etiket <-> buton arasında) odak geçişlerinde
        // balonun yanlışlıkla kapanmaması için, odağın gerçekten
        // whatsapp-float dışına çıktığını kontrol ediyoruz.
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.a
            href={t.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float-label"
            initial={{ opacity: 0, x: 14, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 14, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <span className="whatsapp-float-label-title">{t.whatsappLabel}</span>
            <span className="whatsapp-float-label-value">{t.whatsappValue}</span>
          </motion.a>
        )}
      </AnimatePresence>

      <a
        href={t.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-button"
        aria-label={`${t.whatsappLabel}: ${t.whatsappValue}`}
      >
        <span className="whatsapp-float-pulse" aria-hidden="true" />
        <MessageCircle size={25} strokeWidth={2} />
      </a>
    </div>,
    document.body
  );
}
