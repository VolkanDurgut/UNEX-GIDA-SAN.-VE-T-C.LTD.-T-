import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import { ExportGlobe } from './export-globe';
import styles from './export-story.module.css';

export function ExportStory({ lang, href }: { lang: Lang; href: string }) {
  const en = lang === 'en';
  return (
    <section className={styles.world} id="export" aria-labelledby="world-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <span>{premiumContent[lang].export.eyebrow}</span>
          <h2 id="world-title">{en ? 'From Wheat' : 'Buğdaydan'}<strong>{en ? 'to the World.' : 'Dünyaya.'}</strong></h2>
          <p>{en
            ? 'From our mill in Türkiye, we supply flour to partners around the world, bringing the strength of our production to international markets.'
            : 'Türkiye’deki üretim gücümüzü uluslararası pazarlara taşıyor, farklı coğrafyalardaki iş ortaklarımıza güvenilir un tedariki sağlıyoruz.'}</p>
          <Link href={href}>{en ? 'Explore our exports' : 'İhracatımızı keşfedin'}<ArrowUpRight size={21} aria-hidden /></Link>
        </div>
        <ExportGlobe label={en ? 'Globe highlighting Türkiye' : 'Türkiye’nin vurgulandığı dünya küresi'} />
      </div>
    </section>
  );
}
