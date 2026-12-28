import type { Lang } from '@/lib/translations';
import { privacy } from '@/lib/privacy';
import s from './privacy.module.css';

/** KVKK Aydınlatma Metni / Privacy Notice: metin `lib/privacy.ts` içindedir. */
export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = privacy[lang];
  return (
    <main className={s.page} lang={lang}>
      <header className={s.head}>
        <h1>{t.title} <em>{t.titleEm}</em></h1>
        <p>{t.intro}</p>
        <small>{t.updated}</small>
      </header>
      {t.sections.map(({ title, body }) => (
        <section key={title}>
          <h2>{title}</h2>
          <div>
            {body.map((block, i) => {
              if (typeof block === 'string') return <p key={i}>{block}</p>;
              if (Array.isArray(block)) return <ul key={i}>{block.map((one) => <li key={one}>{one}</li>)}</ul>;
              return (
                <table key={i}>
                  <thead><tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
                  <tbody>{block.rows.map(([name, ...cells]) => (
                    <tr key={name}><th scope="row">{name}</th>{cells.map((cell, j) => <td key={cell} data-label={block.head[j + 1]}>{cell}</td>)}</tr>
                  ))}</tbody>
                </table>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
