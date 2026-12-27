import type { ReactNode } from 'react';
import { Eye, Handshake, Target } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { Reveal } from './motion-primitives';
import s from './about-story.module.css';

/**
 * Hakkımızda sayfasının metni. Ana sayfada kısa hâli vardır (`home-story.tsx`);
 * misyon, vizyon ve değerler iki sayfada ortaktır.
 */
export function AboutStory({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = translations[lang].about;
  return (
    <section id="about-story" className={s.story} aria-labelledby="about-story-title">
      <Reveal className="container">
        <h2 id="about-story-title">{t.sectionTitle} <em>{t.sectionTitleEm}</em></h2>
        <p>{t.intro}</p>
        {t.topics.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
        <div className={s.storyLinks}>{children}</div>
      </Reveal>
    </section>
  );
}

export function AboutPurpose({ lang, reveal = false }: { lang: Lang; reveal?: boolean }) {
  const t = translations[lang].about;
  const Block = reveal ? Reveal : 'div';
  const purpose = [
    { icon: Target, title: t.missionTitle, text: t.mission },
    { icon: Eye, title: t.visionTitle, text: t.vision },
    { icon: Handshake, title: t.valuesTitle, text: t.values },
  ];
  return (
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
  );
}
