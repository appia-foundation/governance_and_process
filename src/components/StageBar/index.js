import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// The three stages of every meeting cycle, shown at the top of each stage page.
export const STAGES = [
  {n: 1, key: 'before', label: 'Before the meeting', text: 'Contribute, circulate, agenda', to: '/docs/contributions/overview'},
  {n: 2, key: 'during', label: 'During the meeting', text: 'Present, discuss, decide', to: '/docs/meetings/running'},
  {n: 3, key: 'after', label: 'After the meeting', text: 'Record, implement, approve', to: '/docs/meetings/minutes'},
];

// Which stage each page belongs to (by doc id). Pages not listed show no bar.
export const PAGE_STAGE = {
  'contributions/overview': 1,
  'contributions/submitting': 1,
  'meetings/cycle': 1,
  'meetings/agenda': 1,
  'meetings/running': 2,
  'contributions/review-and-disposition': 2,
  'governance/decision-making': 2,
  'governance/review-issues': 2,
  'meetings/minutes': 3,
  'governance/baseline': 3,
};

export default function StageBar({current}) {
  return (
    <nav className={styles.bar} aria-label="Meeting cycle stage">
      <span className={styles.label}>Meeting cycle</span>
      <ol className={styles.list}>
        {STAGES.map((s) => (
          <li
            key={s.n}
            className={clsx(styles.item, s.n === current && styles.active, s.n < current && styles.done)}
            style={{'--c': `var(--${s.key})`}}>
            <Link to={s.to} className={styles.link} aria-current={s.n === current ? 'step' : undefined}>
              <span className={styles.num}>{s.n < current ? '✓' : s.n}</span>
              <span className={styles.text}>
                <span className={styles.name}>{s.label}</span>
                <span className={styles.sub}>{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
