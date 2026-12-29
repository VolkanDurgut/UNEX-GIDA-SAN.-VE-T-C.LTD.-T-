'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Lang } from '@/lib/translations';
import { qualityPolicy } from '@/lib/quality-policy';
import { CertificateGallery } from './certificate-gallery';
import { Arrive } from './arrive';
import { PolicyList } from './policy-list';
import s from './quality-principles.module.css';

// Politika başlığındaki dört konu. `items`: resmî metindeki maddelerin sırası (0'dan başlar); metin aynen kullanılır.
const principles = [
  { title: { tr: 'Kalite', en: 'Quality' }, items: [0, 1, 2, 5, 8], files: ['iso-9001', 'iso-10002'], image: '/media/uretim/laboratuvar-analiz.webp', focus: '92% 50%', alt: { tr: 'Laboratuvarda hamur analizi yapan çalışan', en: 'Employee testing dough in the laboratory' } },
  { title: { tr: 'Gıda Güvenliği', en: 'Food Safety' }, items: [4, 6, 7], files: ['iso-22000'], image: '/media/fabrika-turu/paketleme.webp', focus: '78% 50%', alt: { tr: 'Bone ve maskeyle paketleme hattında çalışan ekip', en: 'Team in caps and masks on the packing line' } },
  { title: { tr: 'Çevre', en: 'Environment' }, items: [9], files: ['iso-14001'], image: '/media/anasayfa/fabrika-gun-batimi.webp', focus: '4% 100%', alt: { tr: 'Buğday tarlasının kenarında Unex Gıda siloları', en: 'Unex Gıda silos beside a wheat field' } },
  { title: { tr: 'Helal', en: 'Halal' }, items: [3], files: ['helal'], image: '/media/fabrika-turu/kontrol.webp', focus: '84% 50%', alt: { tr: 'Vals salonuna bakan kontrol odası', en: 'Control room overlooking the roller mills' } },
];

/** Dört ilke: solda fotoğraf sabit kalır ve ilkeyle birlikte ortadan açılarak değişir; sağda maddeler ve ilgili belge akar. */
export function QualityPrinciples({ lang }: { lang: Lang }) {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { items } = qualityPolicy[lang];

  useEffect(() => {
    const articles = [...(list.current?.children ?? [])];
    // Üst kenarı ekranın ortasını geçmiş son ilke etkindir; sayfa hangi yöne atlarsa atlasın doğru fotoğraf kalır.
    const passed = articles.map(() => false);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) passed[articles.indexOf(entry.target)] = entry.isIntersecting;
      setActive(Math.max(0, passed.lastIndexOf(true)));
    }, { rootMargin: '10000% 0px -50% 0px' });
    articles.forEach((article) => observer.observe(article));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={s.principles} id="belgeler">
      <div className={s.stage} aria-hidden="true">
        {principles.map(({ image, focus }, i) => (
          <div key={image} className={s.scene} data-open={i <= active || undefined}>
            <Image src={image} alt="" fill quality={88} sizes="(max-width: 900px) 1px, max(50vw, 180vh)" style={{ objectPosition: focus }} />
          </div>
        ))}
      </div>
      <div ref={list}>
        {principles.map(({ title, items: order, files, image, focus, alt }) => (
          <article key={image} className={s.principle}>
            <div className={s.photo}><Image src={image} alt={alt[lang]} fill quality={88} sizes="(max-width: 900px) 180vw, 1px" style={{ objectPosition: focus }} /></div>
            <Arrive className={s.title} line={26}><h2 data-title={title[lang]}><span>{title[lang]}</span></h2></Arrive>
            <PolicyList items={order.map((i) => items[i])} />
            <CertificateGallery lang={lang} files={files} />
          </article>
        ))}
      </div>
    </section>
  );
}
