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
 */
const scenes = [
  { id: 'journey', image: '/media/unex-karsilama-4k.webp', ratio: 4 / 3, top: .1 },
  { id: 'grain', image: '/premium/gv-02-bugday-taneleri.webp', ratio: 2, light: true },
  { id: 'mill', image: '/media/vals.webp', ratio: 16 / 9 },
  { id: 'sift', image: `${mill}gv14-sifter.webp`, ratio: 16 / 9 },
  { id: 'control', image: `${mill}gv15-control.webp`, ratio: 4 / 3 },
  { id: 'lab', image: '/media/library/laboratory/gv16-lab.webp', ratio: 2400 / 1160 },
  { id: 'packing', image: '/media/export-packing.webp', ratio: 16 / 9 },
];

const copy = {
  tr: [
    { label: 'ÜRETİM VE KALİTE', title: 'Buğdayın', accent: 'una yolculuğu', alt: 'Unex Gıda karşılama salonu, ışıklı logo ve buğday başakları' },
    { label: 'Depolama', title: 'Her tanenin', accent: 'bir karakteri var', text: 'Buğdayın sertliği ve nemi, öğütmedeki davranışını belirler. Unex’te buğday, değirmene girmeden önce temizlenir ve tavlanır.', alt: 'Buğday taneleri' },
    { label: 'Öğütme', title: 'Valslerin', accent: 'ritmi', text: 'Buğday, farklı hızlarda dönen valslerin arasından geçerken açılır. Her geçişte tanenin un veren iç kısmı kepekten biraz daha ayrılır.', alt: 'Değirmendeki vals makineleri' },
    { label: 'Eleme', title: 'İnceliğe göre', accent: 'ayrılan yollar', text: 'Elekler, öğütülen parçacıkları boyutlarına göre ayırır. İnce un elekten geçer. Daha iri parçalar yeniden öğütülmek üzere valslere döner.', alt: 'Kapalı eleklerin sıralandığı elek katı' },
    { label: 'Dijital kontrol', title: 'Üretim hattına', accent: 'tek bakış', text: 'Değirmenin farklı katlarında ilerleyen üretim, kontrol odasından izlenir. Ekranlar, birbirine bağlı makinelerin çalışma durumunu bir arada gösterir.', alt: 'Üretim hattını gösteren kontrol odası ekranları' },
    { label: 'Laboratuvar', title: 'Undan', accent: 'hamura', text: 'Un ne kadar su alır, hamur yoğrulurken nasıl davranır? Unex laboratuvarı bu soruların yanıtıyla unun hangi uygulamaya uygun olduğunu belirler.', alt: 'Kalite kontrol laboratuvarı' },
    { label: 'Paketleme', title: 'Otomatik', accent: 'paketleme', text: 'Ekmek, bisküvi veya makarna için üretilen un çuvallanır, paletlenir ve sevkiyata hazırlanır.', alt: 'Un çuvallarının hazırlandığı paketleme hattı' },
  ],
  en: [
    { label: 'PRODUCTION AND QUALITY', title: 'From wheat', accent: 'to flour', alt: 'Unex Gıda reception hall with the illuminated logo and wheat ears' },
    { label: 'Storage', title: 'Every grain', accent: 'has its character', text: 'Hardness and moisture shape how wheat behaves during milling. At Unex, wheat is cleaned and tempered before it enters the mill.', alt: 'Wheat grains' },
    { label: 'Milling', title: 'The rhythm of', accent: 'the rollers', text: 'Rollers turning at different speeds open the grain. Each pass separates more of the flour-bearing endosperm from the bran.', alt: 'Roller mills in the milling hall' },
    { label: 'Sifting', title: 'A path for', accent: 'each particle', text: 'Sifters separate particles by size. Fine flour passes through the mesh while larger particles return to the rollers for another pass.', alt: 'Enclosed sifters on the sifting floor' },
    { label: 'Digital control', title: 'The mill', accent: 'at a glance', text: 'Production across the floors of the mill is followed from the control room. The displays bring the operating status of connected machines into one view.', alt: 'Control room displays showing the production line' },
    { label: 'Laboratory', title: 'From flour', accent: 'to dough', text: 'How much water does the flour absorb, and how does the dough respond to mixing? The Unex laboratory uses the answers to determine which applications suit each flour.', alt: 'Quality control laboratory' },
    { label: 'Packing', title: 'Automated', accent: 'packing', text: 'Flour milled for bread, biscuits or pasta is bagged, palletized and prepared for shipment.', alt: 'Packing line preparing flour bags' },
  ],
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const last = scenes.length - 1;

/** Aşağı kaydırdıkça sıradaki sahne sağdan ve soldan gelip ortada birleşir, yukarı çıktıkça yanlara açılır. */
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
      const { height } = stage.getBoundingClientRect();
      const step = (section.offsetHeight - height) / last;
      const p = clamp(-section.getBoundingClientRect().top / step, 0, last);
      layers.forEach((layer, i) => {
        // İnerken iki yarı yanlardan gelip ortada birleşir, çıkarken aynı yoldan açılır.
        const enter = i ? smooth(clamp((p - i + .8) / .6)) : 1;
        const leave = i < last ? clamp((p - i - .2) / .6) : 0;
        const [left, right] = layer.children as unknown as HTMLElement[];
        const joined = enter >= 1;
        layer.style.visibility = enter > 0 && leave < 1 ? 'visible' : 'hidden';
        layer.style.scale = String(1 + leave * .06);
        layer.style.setProperty('--seam', joined ? '0' : '1');
        left.style.clipPath = joined ? 'none' : 'inset(0 50% 0 0)';
        left.style.transform = joined ? 'none' : `translateX(${(enter - 1) * 50}%)`;
        right.style.visibility = joined ? 'hidden' : 'inherit';
        right.style.transform = `translateX(${(1 - enter) * 50}%)`;
      });
      panels.forEach((panel, i) => {
        const distance = p - i;
        const shown = clamp(1 - (Math.abs(distance) - .12) / .16);
        panel.style.opacity = String(shown);
        panel.style.pointerEvents = shown > .6 ? 'auto' : 'none';
        // Yazı da sol yarıyla birlikte soldan gelir.
        panel.style.transform = `translateX(${Math.min(0, distance) * 24}vw)`;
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
                {['left', 'right'].map((side) => (
                  <div key={side} className={`${s.half} ${s[side]}`} aria-hidden={side === 'right' || undefined}>
                    <div className={s.photo}>
                      {i <= ready && (i > 0 || side === 'left') && (
                        <Image src={image} alt={side === 'left' ? alt : ''} fill priority={i === 0} style={top === undefined ? undefined : { objectPosition: `50% ${top * 100}%` }} loading={i ? 'eager' : undefined}
                          sizes={light ? '(max-width: 760px) 100vw, 62vw' : `max(100vw, ${Math.round(ratio * 100)}vh)`} />
                      )}
                    </div>
                  </div>
                ))}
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
                  <a className={s.link} href="#kalite">{en ? 'Our quality policy' : 'Kalite politikamız'} <ArrowDown size={18} aria-hidden /></a>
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
