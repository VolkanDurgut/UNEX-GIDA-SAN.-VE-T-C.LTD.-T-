import { Fragment } from 'react';
import styles from './home-hero.module.css';

/**
 * Motto: film adı gibi açılır; harfler kameranın önünden, ışık içinde gelip satır satır yerine oturur.
 * Tam cümle ekran okuyucuya tek parça verilir; azaltılmış harekette hareketsizdir.
 */
export function Motto({ lines }: { lines: readonly string[] }) {
  const words = lines.map((line) => line.split(' '));
  const before = (l: number, w: number) => words.slice(0, l).flat().concat(words[l].slice(0, w)).join('').length;
  return (
    <h1 className={`ph-hero-title ${styles.motto}`} aria-label={lines.join(', ')}>
      {words.map((line, l) => (
        <span key={l} className={styles.line} aria-hidden="true">
          {line.map((word, w) => (
            <Fragment key={w}>{w > 0 && ' '}<span className={styles.word}>
              {[...word].map((letter, i) => {
                const n = before(l, w) + i;
                return (
                  <span key={i} className={styles.letter} style={{
                    animationDelay: `${(2.2 + l * 0.4 + n * 0.035).toFixed(2)}s`,
                    '--x': `${((n * 7) % 5) * 0.14 - 0.1}em`,
                    '--y': `${(((n * 11) % 7) - 3) * 0.09}em`,
                  } as React.CSSProperties}>{letter}</span>
                );
              })}
            </span></Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
}
