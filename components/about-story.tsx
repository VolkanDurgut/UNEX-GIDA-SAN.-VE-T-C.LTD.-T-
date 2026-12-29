import type { ReactNode } from 'react';
import { translations, type Lang } from '@/lib/translations';
import { CenterLines } from './center-lines';
import s from './about-story.module.css';

/**
 * Hakkımızda sayfasının metni. Ana sayfada kısa hâli vardır (`home-story.tsx`);
 * misyon, vizyon ve değerler iki sayfada ortaktır.
 */
export function AboutStory({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = translations[lang].about;
  return (
    <section id="about-story" className={s.story} aria-labelledby="about-story-title">
      <CenterLines className="container">
        <h2 id="about-story-title">{t.sectionTitle} <em>{t.sectionTitleEm}</em></h2>
        <p>{t.intro}</p>
        {t.topics.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
        <div className={s.storyLinks} data-line>{children}</div>
      </CenterLines>
    </section>
  );
}
