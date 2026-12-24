import { Check } from 'lucide-react';
import styles from './contact-forms.module.css';

export function ContactFormSteps({ labels, step }: { labels: string[]; step: number }) {
  return (
    <ol className={styles.steps}>
      {labels.map((label, index) => (
        <li key={label} aria-current={index === step ? 'step' : undefined}>
          <span aria-hidden="true">{index < step ? <Check size={13} /> : index + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}
