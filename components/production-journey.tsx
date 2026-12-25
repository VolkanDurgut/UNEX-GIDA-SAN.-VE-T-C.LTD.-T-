'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import s from './production-journey.module.css';

const mill = '/media/library/milling/';

/**
 * image: sahne fotoğrafı, ratio: en/boy oranı.
 * top: fotoğrafın dikey hizası (0 üst, .5 orta); kapakta logo menünün altında kalmasın diye yukarıdan hizalı.
 * focus: kameranın içine girdiği nokta (fotoğrafın yüzdesi). Sonraki sahne buradan açılır.
 */
const scenes = [
  { id: 'journey', image: '/media/unex-karsilama-4k.webp', ratio: 4 / 3, focus: [51, 65], top: .1 },
  { id: 'grain', image: '/premium/gv-02-bugday-taneleri.webp', ratio: 2, focus: [50, 50], light: true },
  { id: 'mill', image: '/media/vals.webp', ratio: 16 / 9, focus: [72, 25] },
  { id: 'sift', image: `${mill}gv14-sifter.webp`, ratio: 16 / 9, focus: [24, 50] },
  { id: 'control', image: `${mill}gv15-control.webp`, ratio: 4 / 3, focus: [50, 46] },
  { id: 'lab', image: '/media/library/laboratory/gv16-lab.webp', ratio: 2400 / 1160, focus: [68, 48] },
  { id: 'packing', image: '/media/export-packing.webp', ratio: 16 / 9, focus: [62, 52] },
];

const copy = {
  tr: [
    { label: 'ÜRETİM', title: 'Buğdayın', accent: 'una yolculuğu', alt: 'Unex Gıda karşılama salonu, ışıklı logo ve buğday başakları' },
    { label: 'Depolama', title: 'Her tanenin', accent: 'bir karakteri var', text: 'Buğdayın sertliği ve nemi, öğütme sırasında nasıl davranacağını belirler. Depolamada amaç, tanenin bu özelliklerini değirmene ulaşana kadar korumaktır.', alt: 'Buğday taneleri' },
    { label: 'Öğütme', title: 'Valslerin', accent: 'ritmi', text: 'Buğday, farklı hızlarda dönen valslerin arasından geçerken açılır. Her geçişte tanenin un veren iç kısmı kepekten biraz daha ayrılır.', alt: 'Değirmendeki vals makineleri' },
    { label: 'Eleme', title: 'İnceliğe göre', accent: 'ayrılan yollar', text: 'Elekler, öğütülen parçacıkları boyutlarına göre ayırır. İnce un elekten geçer. Daha iri parçalar yeniden öğütülmek üzere valslere döner.', alt: 'Kapalı eleklerin sıralandığı elek katı' },
    { label: 'Dijital kontrol', title: 'Üretim hattına', accent: 'tek bakış', text: 'Değirmenin farklı katlarında ilerleyen üretimi kontrol odasından izliyoruz. Ekranlar, birbirine bağlı makinelerin çalışma durumunu bir arada gösteriyor.', alt: 'Üretim hattını gösteren kontrol odası ekranları' },
    { label: 'Laboratuvar', title: 'Undan', accent: 'hamura', text: 'Un ne kadar su alır? Yoğurma sırasında hamur nasıl davranır? Bu soruların yanıtları, unun hangi uygulamaya uygun olduğunu anlamamıza yardımcı olur.', alt: 'Kalite kontrol laboratuvarı' },
    { label: 'Paketleme', title: 'Altı un,', accent: 'farklı tarifler', text: 'Ekmek, bisküvi veya makarna için üretilen un, kendi çuvalında sevkiyata hazırlanır.', alt: 'Un çuvallarının hazırlandığı paketleme hattı' },
  ],
  en: [
    { label: 'PRODUCTION', title: 'From wheat', accent: 'to flour', alt: 'Unex Gıda reception hall with the illuminated logo and wheat ears' },
    { label: 'Storage', title: 'Every grain', accent: 'has its character', text: 'Hardness and moisture shape how wheat behaves during milling. Storage helps preserve those characteristics until the grain reaches the mill.', alt: 'Wheat grains' },
    { label: 'Milling', title: 'The rhythm of', accent: 'the rollers', text: 'Rollers turning at different speeds open the grain. Each pass separates more of the flour-bearing endosperm from the bran.', alt: 'Roller mills in the milling hall' },
    { label: 'Sifting', title: 'A path for', accent: 'each particle', text: 'Sifters separate particles by size. Fine flour passes through the mesh while larger particles return to the rollers for another pass.', alt: 'Enclosed sifters on the sifting floor' },
    { label: 'Digital control', title: 'The mill', accent: 'at a glance', text: 'From the control room, we follow production across the floors of the mill. The displays bring the operating status of connected machines into one view.', alt: 'Control room displays showing the production line' },
    { label: 'Laboratory', title: 'From flour', accent: 'to dough', text: 'How much water does the flour absorb? How does the dough respond to mixing? The answers help us understand which applications suit each flour.', alt: 'Quality control laboratory' },
    { label: 'Packing', title: 'Six flours,', accent: 'different recipes', text: 'Flour milled for bread, biscuits or pasta is packed in its own bag and prepared for shipment.', alt: 'Packing line preparing flour bags' },
  ],
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const last = scenes.length - 1;

/** Kaydırdıkça kamera bir sahnenin içine girer, sıradaki sahne o noktadan açılır. */
export function ProductionJourney({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const texts = copy[lang];
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  // Fotoğraflar sırası yaklaştıkça yüklenir.
  const [ready, setReady] = useState(1);

  useEffect(() => {
    const section = root.current;
    const stage = section?.querySelector<HTMLElement>('[data-stage]');
    // Azaltılmış harekette sahneler alt alta, durağan bölümler olarak görünür.
    if (!section || !stage || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const all = requestAnimationFrame(() => setReady(last));
      return () => cancelAnimationFrame(all);
    }
    const layers = [...stage.querySelectorAll<HTMLElement>('[data-layer]')];
    const panels = [...stage.querySelectorAll<HTMLElement>('[data-panel]')];
    const progress = stage.querySelector<HTMLElement>('[data-progress]');
    let frame = 0;

    const update = () => {
      frame = 0;
      const { width, height } = stage.getBoundingClientRect();
      const step = (section.offsetHeight - height) / last;
      const p = clamp(-section.getBoundingClientRect().top / step, 0, last);
      // Kırpılan fotoğrafta odak noktasının ekrandaki yeri.
      const points = scenes.map(({ ratio, focus: [x, y], light, top = .5 }) => {
        if (light) return width > 760 ? [64, 38] : [50, 36];
        const w = Math.max(width, height * ratio);
        const h = w / ratio;
        return [
          clamp(((width - w) / 2 + (w * x) / 100) / width, .08, .92) * 100,
          clamp(((height - h) * top + (h * y) / 100) / height, .12, .88) * 100,
        ];
      });
      layers.forEach((layer, i) => {
        const enter = i ? smooth(clamp((p - i + .62) / .5)) : 1;
        const leave = i < last ? smooth(clamp((p - i - .38) / .5)) : 0;
        const [x, y] = points[Math.max(0, i - 1)];
        layer.style.visibility = enter > 0 && leave < 1 ? 'visible' : 'hidden';
        layer.style.clipPath = enter < 1 ? `circle(${enter * 125}vmax at ${x}% ${y}%)` : 'none';
        const photo = layer.firstElementChild as HTMLElement;
        photo.style.transformOrigin = `${points[i][0]}% ${points[i][1]}%`;
        photo.style.transform = `scale(${1.18 - .18 * enter + leave * 1.1})`;
      });
      panels.forEach((panel, i) => {
        const distance = p - i;
        const shown = clamp(1 - (Math.abs(distance) - .2) / .16);
        panel.style.opacity = String(shown);
        panel.style.pointerEvents = shown > .6 ? 'auto' : 'none';
        panel.style.transform = `translateY(${-distance * 110}px)`;
      });
      progress?.style.setProperty('scale', `1 ${p / last}`);
      setCurrent(Math.round(p));
      setReady((value) => Math.max(value, Math.min(last, Math.ceil(p) + 1)));
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, []);

  return (
    <section ref={root} className={`${s.journey} ph-hero-g2 inner-hero`} aria-label={en ? 'Production stages' : 'Üretim aşamaları'}>
      {scenes.map(({ id }, i) => <span key={id} id={id} className={s.anchor} style={{ '--i': i } as React.CSSProperties} />)}
      <div className={s.stage} data-stage>
        {scenes.map(({ id, image, ratio, light, top }, i) => {
          const { label, title, accent, text, alt } = texts[i];
          return (
            <div key={id} className={s.scene}>
              <div data-layer className={`${s.layer} ${light ? s.light : ''}`} style={{ zIndex: i }}>
                <div className={s.photo}>
                  {i <= ready && (
                    <Image src={image} alt={alt} fill priority={i === 0} style={top === undefined ? undefined : { objectPosition: `50% ${top * 100}%` }} loading={i ? 'eager' : undefined}
                      sizes={light ? '(max-width: 760px) 100vw, 62vw' : `max(100vw, ${Math.round(ratio * 100)}vh)`} />
                  )}
                </div>
              </div>
              <div data-panel className={`${s.panel} ${light ? s.dark : ''}`} onFocus={() => {
                if (current !== i) document.getElementById(id)?.scrollIntoView();
              }}>
                <p className={i ? s.label : 'ph-eyebrow'}>{label}</p>
                {i ? <h2>{title} <em>{accent}</em></h2>
                  : <h1 className="ph-hero-title">{title} <em>{accent}</em></h1>}
                {text && <p className={s.text}>{text}</p>}
                {i === 0 && (
                  <div className="ph-actions">
                    <a className="ph-btn" href="#grain">{en ? 'Explore the mill' : 'Tesisi keşfedin'} <ArrowDown aria-hidden /></a>
                  </div>
                )}
                {id === 'lab' && (
                  <Link className={s.link} href={en ? '/en/quality' : '/kalitemiz'}>{en ? 'Quality' : 'Kalitemiz'} <ArrowUpRight size={18} aria-hidden /></Link>
                )}
                {id === 'packing' && (
                  <Link className={s.link} href={en ? '/en/products' : '/urunlerimiz'}>{en ? 'Products' : 'Ürünlerimiz'} <ArrowUpRight size={18} aria-hidden /></Link>
                )}
              </div>
            </div>
          );
        })}
        <nav className={s.rail} aria-label={en ? 'Production stages' : 'Üretim aşamaları'}>
          <i data-progress />
          {scenes.map(({ id }, i) => (
            <a key={id} href={`#${id}`} aria-current={current === i ? 'step' : undefined}
              style={{ top: `${(i / last) * 100}%` }}><span>{i ? texts[i].label : (en ? 'Production' : 'Üretim')}</span></a>
          ))}
        </nav>
      </div>
    </section>
  );
}
