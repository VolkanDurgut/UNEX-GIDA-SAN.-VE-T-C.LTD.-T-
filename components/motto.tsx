import { Fragment } from 'react';
import styles from './home-hero.module.css';

/**
 * Motto: harfler rüzgârla savrulan un gibi dağınık ve bulanık gelir, satır satır yerine oturur.
 * Tam cümle ekran okuyucuya tek parça verilir; azaltılmış harekette hareketsizdir.
 */
export function Motto({ lines }: { lines: readonly string[] }) {
  const words = lines.map((line) => line.split(' '));
  const before = (l: number, w: number) => words.slice(0, l).flat().concat(words[l].slice(0, w)).join('').length;
  return (
    <h1 className={`ph-hero-title ${styles.motto}`} aria-label={lines.join(' ')}>
      {words.map((line, l) => (
        <span key={l} className={styles.line} aria-hidden="true">
          {line.map((word, w) => (
            <Fragment key={w}>{w > 0 && ' '}<span className={styles.word}>
              {[...word].map((letter, i) => {
                const n = before(l, w) + i;
                return (
                  <span key={i} className={styles.letter} style={{
                    animationDelay: `${(0.5 + l * 0.35 + n * 0.045).toFixed(2)}s`,
                    '--x': `${0.5 + ((n * 7) % 5) * 0.22}em`,
                    '--y': `${(((n * 11) % 7) - 3) * 0.17}em`,
                    '--r': `${(((n * 5) % 7) - 3) * 9}deg`,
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
