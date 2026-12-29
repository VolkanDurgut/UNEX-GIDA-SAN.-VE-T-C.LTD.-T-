import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { ChairmanStage } from './chairman-stage';
import s from './chairman-message.module.css';

/** Ana sayfadaki kısa hâl: mesajın ilk paragrafı ve tamamına giden bağlantı. */
export function HomeChairman({ lang }: { lang: Lang }) {
  const t = translations[lang].about.message;
  return (
    <ChairmanStage name={t.name} role={t.role} label={`${t.title} ${t.titleEm}`}>
      <h2>{t.title} <em>{t.titleEm}</em></h2>
      <h3>{t.lead}</h3>
      <p>{t.paragraphs[0]}</p>
      <Link href={lang === 'tr' ? '/baskanin-mesaji' : '/en/chairmans-message'} className="ph-link">{t.more}<ArrowRight size={17} aria-hidden /></Link>
    </ChairmanStage>
  );
}

/** Başkanın mesajı sayfası: yarım ekran fabrika görselli kapak, altında portre ve mesajın tamamı. */
export function ChairmanPage({ lang }: { lang: Lang }) {
  const t = translations[lang].about.message;
  return (
    <main>
      <section className={`page-hero ph-hero ph-hero-g2 inner-hero ${s.cover}`}>
        <Image src="/media/anasayfa/fabrika-gun-batimi.webp" alt="" fill preload quality={88} sizes="(max-width: 760px) 160vw, 100vw" />
        <h1 className="ph-hero-title">{t.title} <em>{t.titleEm}</em></h1>
      </section>
      <ChairmanStage name={t.name} role={t.role} label={t.greeting}>
        <h2>{t.greeting}</h2>
        {t.paragraphs.map((text) => <p key={text}>{text}</p>)}
      </ChairmanStage>
    </main>
  );
}
