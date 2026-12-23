import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ROLES, STAGES} from './roles';
import styles from './styles.module.css';

function Chip({id, muted}) {
  const r = ROLES[id];
  return (
    <span className={clsx(styles.chip, muted && styles.muted)} style={{'--role': `var(--role-${id})`}}>
      <span className={styles.dot} />
      {r.short}
    </span>
  );
}

// Colour-coded cards, one per role.
export function RoleCards({only}) {
  const ids = only || Object.keys(ROLES);
  return (
    <div className={styles.cards}>
      {ids.map((id) => {
        const r = ROLES[id];
        return (
          <Link key={id} to={r.to} className={styles.card} style={{'--role': `var(--role-${id})`}}>
            <span className={styles.cardTitle}>{r.label}</span>
            <span className={styles.cardLine}>{r.line}</span>
          </Link>
        );
      })}
    </div>
  );
}

// Who does what, grouped by stage, with a role filter.
export function WhoDoesWhat() {
  const [pick, setPick] = useState(null);
  const ids = ['contrib', 'editor', 'tf', 'chair', 'vice', 'wg', 'pc', 'sc', 'admin'];
  return (
    <div className={styles.wdw}>
      <div className={styles.filter} role="group" aria-label="Highlight a role">
        <span className={styles.filterLabel}>Highlight a role:</span>
        {ids.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={pick === id}
            className={clsx(styles.chip, styles.chipBtn, pick === id && styles.chipOn)}
            style={{'--role': `var(--role-${id})`}}
            onClick={() => setPick(pick === id ? null : id)}>
            <span className={styles.dot} />
            {ROLES[id].short}
          </button>
        ))}
      </div>
      {STAGES.map((s, si) => (
        <section key={s.stage} className={styles.stage} style={{'--stage': `var(--stage-${si * 2 + 1})`}}>
          <h4 className={styles.stageHead}>
            <span className={styles.stageNum}>{si + 1}</span>
            {s.stage}
          </h4>
          <div className={styles.rowHead} aria-hidden="true">
            <span>Activity</span>
            <span>Does it</span>
            <span>Decides or signs off</span>
          </div>
          {s.items.map((it) => {
            const involved = [...it.does, ...it.decides];
            const dim = pick && !involved.includes(pick);
            return (
              <div key={it.what} className={clsx(styles.row, dim && styles.rowDim)}>
                <span className={styles.what}>{it.what}</span>
                <span className={styles.who}>
                  <span className={styles.mobileLabel}>Does it: </span>
                  {it.does.map((id) => <Chip key={id} id={id} muted={pick && pick !== id} />)}
                </span>
                <span className={styles.who}>
                  <span className={styles.mobileLabel}>Decides: </span>
                  {it.decides.length ? it.decides.map((id) => <Chip key={id} id={id} muted={pick && pick !== id} />) : <span className={styles.none}>—</span>}
                </span>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
