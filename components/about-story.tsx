import type { ReactNode } from 'react';
import { Eye, Handshake, Target } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import s from './about-story.module.css';

/**
 * Hakkımızda metni, misyon, vizyon ve değerler; ana sayfada ve Hakkımızda sayfasında aynıdır.
 * Ana sayfada kapağın hemen altında durduğu için beklemeden görünür; `children` yalnızca Hakkımızda’daki bağlantılardır.
 */
export function AboutStory({ lang, children }: { lang: Lang; children?: ReactNode }) {
  const t = translations[lang].about;
  const Block = children ? Reveal : 'div';
  const purpose = [
    { icon: Target, title: t.missionTitle, text: t.mission },
    { icon: Eye, title: t.visionTitle, text: t.vision },
    { icon: Handshake, title: t.valuesTitle, text: t.values },
  ];
  return (
    <>
      <section id="about-story" className={s.story} aria-labelledby="about-story-title">
        <Block className="container">
          <h2 id="about-story-title">{t.sectionTitle} <em>{t.sectionTitleEm}</em></h2>
          <p>{t.intro}</p>
          {t.topics.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          {children && <div className={s.storyLinks}>{children}</div>}
        </Block>
      </section>
      <section className={s.purpose} aria-label={purpose.map(({ title }) => title).join(', ')}>
        <Block className={`container ${s.purposeGrid}`}>
          {purpose.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon strokeWidth={1.4} aria-hidden />
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </Block>
      </section>
    </>
  );
}
