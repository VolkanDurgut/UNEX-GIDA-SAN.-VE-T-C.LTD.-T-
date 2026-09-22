'use client';

import dynamic from 'next/dynamic';

/** Leaflet, tarayıcı window/document nesnelerine ihtiyaç duyduğu için
 *  sunucuda render edilemiyor (SSR sırasında hata verir). Next.js'te
 *  ssr:false ile dynamic() SADECE bir Client Component içinden
 *  çağrılabilir — bu yüzden .contact-map (page.tsx, bir Server
 *  Component) bu küçük client wrapper'ı render ediyor, gerçek harita
 *  bileşenini (contact-map.tsx) o zaman ve sadece tarayıcıda yüklüyor. */
const ContactMap = dynamic(() => import('./contact-map').then((mod) => mod.ContactMap), {
  ssr: false,
  loading: () => <div className="contact-map-canvas contact-map-loading" aria-hidden="true" />,
});

export function ContactMapLoader() {
  return (
    <div className="contact-map">
      <ContactMap />
    </div>
  );
}