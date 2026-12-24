import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { ExportQuote } from './export-quote';
import { QualityProductShowcase } from './quality-product-showcase';
import s from './plant-tour.module.css';

const lib = '/media/library/';

export function PlantTour({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = (tr: string, english: string) => en ? english : tr;
  const stages = [
    {
      id: 'grain', label: t('Depolama', 'Storage'),
      title: t('Her tanenin', 'Inside every'), accent: t('bir karakteri var', 'grain'),
      copy: t('Buğdayın sertliği ve nemi, öğütme sırasında nasıl davranacağını belirler. Depolamada amaç, tanenin bu özelliklerini değirmene ulaşana kadar korumaktır.', 'Hardness and moisture shape how wheat behaves during milling. Storage helps preserve those characteristics until the grain reaches the mill.'),
      image: '/premium/gv-02-bugday-taneleri.webp', detail: '/premium/gv-01b-bugday-basaklari.webp',
    },
    {
      id: 'mill', label: t('Öğütme', 'Milling'),
      title: t('Valslerin', 'The rhythm of'), accent: t('ritmi', 'the rollers'),
      copy: t('Buğday, farklı hızlarda dönen valslerin arasından geçerken açılır. Her geçişte tanenin un veren iç kısmı kepekten biraz daha ayrılır.', 'Rollers turning at different speeds open the grain. Each pass separates more of the flour-bearing endosperm from the bran.'),
      image: lib + 'milling/gv13-line.webp', mobile: lib + 'milling/gv13-roller-mobile.webp',
      detail: '/media/vals.webp',
    },
    {
      id: 'sift', label: t('Eleme ve dağıtım', 'Sifting and routing'),
      title: t('İnceliğe göre', 'A path for'), accent: t('ayrılan yollar', 'each particle'),
      copy: t('Elekler, öğütülen parçacıkları boyutlarına göre ayırır. İnce un elekten geçer. Daha iri parçalar yeniden öğütülmek üzere valslere döner.', 'Sifters separate particles by size. Fine flour passes through the mesh while larger particles return to the rollers for another pass.'),
      image: lib + 'milling/gv14-sifter.webp', mobile: lib + 'milling/gv14-flow-mobile.webp',
      detail: lib + 'milling/gv14-distribution.webp',
    },
    {
      id: 'control', label: t('Dijital kontrol', 'Digital monitoring'),
      title: t('Üretim hattına', 'The mill'), accent: t('tek bakış', 'at a glance'),
      copy: t('Değirmenin farklı katlarında ilerleyen üretimi kontrol odasından izliyoruz. Ekranlar, hat boyunca birbirine bağlı makinelerin çalışma durumunu bir arada gösteriyor.', 'From the control room, we follow production across the floors of the mill. The displays bring the operating status of connected machines into one view.'),
      image: lib + 'milling/gv15-control.webp',
    },
    {
      id: 'lab', label: t('Laboratuvar', 'Laboratory'),
      title: t('Undan', 'From flour'), accent: t('hamura', 'to dough'),
      copy: t('Un ne kadar su alır? Yoğurma sırasında hamur nasıl davranır? Laboratuvarda bu soruların yanıtları, unun hangi uygulamaya uygun olduğunu anlamamıza yardımcı olur.', 'How much water does the flour absorb? How does the dough respond to mixing? In the laboratory, these questions help us understand which applications suit each flour.'),
      image: lib + 'laboratory/gv16-lab.webp',
    },
    {
      id: 'packing', label: t('Paketleme', 'Packing'),
      title: t('Altı un,', 'Six flours,'), accent: t('farklı tarifler', 'different recipes'),
      copy: t('Ekmek, bisküvi veya makarna için aradığınız unu seçin. Çuvalın üzerindeki ürün adına dokunarak kullanım alanlarını ve teknik özellikleri inceleyin.', 'Choose a flour for bread, biscuits or pasta. Select a product below to see its applications and technical specifications.'),
      image: '/media/export-packing.webp', mobile: lib + 'packaging/gv17-team-mobile.webp',
    },
  ];

  return (
    <main className={s.tour} lang={lang}>
      <section className={s.hero}>
        <picture>
          <source media="(max-width: 700px)" srcSet={lib + 'factory/gv10-entry-mobile.webp'} />
          <Image src="/media/dji0077-1920.webp" alt="" fill priority unoptimized />
        </picture>
        <div>
          <span className={s.tag}>01 / 08　 Unex Gıda · {t('Üretim', 'Production')}</span>
          <h1>{t('Buğdayın', 'From wheat')} <em>{t('una yolculuğu', 'to flour')}</em></h1>
          <a className="ph-btn ph-btn-gold" href="#grain">{t('Tesisi keşfet', 'Explore the mill')} <ArrowDown size={18} /></a>
        </div>
      </section>
      {stages.map(({ id, label, title, accent, copy, image, mobile, detail }, index) => (
        <section key={id} id={id} className={s.stage} aria-labelledby={id + '-title'}>
          <div className={s.row}>
            <div className={s.frame}>
              <picture>
                {mobile && <source media="(max-width: 700px)" srcSet={mobile} />}
                <Image src={image} alt="" fill unoptimized />
              </picture>
              {detail && <Image className={s.detail} src={detail} alt="" width={480} height={360} />}
            </div>
            <div className={s.story}>
              <span className={s.tag}>0{index + 2} / 08　 {label}</span>
              <h2 id={id + '-title'}>{title} <em>{accent}</em></h2>
              <p>{copy}</p>
              {id === 'lab' && <Link href={en ? '/en/quality' : '/kalitemiz'} className={s.link}>{t('Kalitemiz', 'Quality')} <ArrowUpRight size={18} /></Link>}
            </div>
          </div>
          {id === 'packing' && <div className={s.range}><QualityProductShowcase lang={lang} studio /></div>}
        </section>
      ))}
      <section className={s.end}>
        <Image src="/export-network-map-transparent.png" width={980} height={570} alt="" />
        <div>
          <span className={s.tag}>08 / 08　 {t('İhracat', 'Export')}</span>
          <h2>{t('Değirmenden', 'From our mill')} <em>{t('dünyaya', 'to the world')}</em></h2>
          <p>{t('Ürün, miktar ve teslimat limanını paylaşın. İhracat ekibimiz talebinizi değerlendirsin.', 'Tell us the product, quantity and destination port so our export team can review your request.')}</p>
          <div className={s.actions}>
            <ExportQuote lang={lang} />
            <Link className="ph-btn ph-btn-ghost" href={en ? '/en/export' : '/ihracat'}>{t('İhracat', 'Export')} <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
