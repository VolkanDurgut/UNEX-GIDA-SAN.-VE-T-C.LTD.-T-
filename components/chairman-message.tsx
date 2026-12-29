import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { ChairmanStage } from './chairman-stage';
import { Reveal } from './motion-primitives';
import s from './chairman-message.module.css';

/** Ana sayfadaki kısa hâl: mesajın ilk paragrafı ve tamamına giden bağlantı. */
export function HomeChairman({ lang }: { lang: Lang }) {
  const t = translations[lang].about.message;
  return (
    <ChairmanStage name={t.name} labelledBy="chairman-title">
      <h2 id="chairman-title">{t.title} <em>{t.titleEm}</em></h2>
      <h3>{t.lead}</h3>
      <p>{t.paragraphs[0]}</p>
      <Link href={lang === 'tr' ? '/baskanin-mesaji' : '/en/chairmans-message'} className="ph-link">{t.more}<ArrowRight size={17} aria-hidden /></Link>
    </ChairmanStage>
  );
}

/** Başkanın mesajı sayfası: kapak, mesajın tamamı ve imza bölümü. */
export function ChairmanPage({ lang }: { lang: Lang }) {
  const t = translations[lang].about.message;
  return (
    <main>
      <ChairmanStage name={t.name} labelledBy="chairman-title" cover>
        <h1 id="chairman-title" className="ph-hero-title">{t.title} <em>{t.titleEm}</em></h1>
        <p>{t.lead}</p>
        <a className="ph-btn" href="#mesaj">{t.read}<ArrowDown size={18} aria-hidden /></a>
      </ChairmanStage>
      <section id="mesaj" className={s.letter} aria-label={t.greeting}>
        <Reveal>
          <h2>{t.greeting}</h2>
          {t.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <p className={s.sign}><strong>{t.name}</strong>{t.role}</p>
        </Reveal>
      </section>
    </main>
  );
}
