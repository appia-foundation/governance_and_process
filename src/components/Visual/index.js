import React from 'react';
import Link from '@docusaurus/Link';
import {ROLES} from '../Roles/roles';
import styles from './styles.module.css';

// Reusable visual building blocks for guide pages. Every prop is plain data,
// so pages stay readable in Markdown. Available on every page without imports.

/** Progress colour (1–9) for step i of n: muted amber (start) → navy (finish). */
export function stageFor(i, n) {
  return n <= 1 ? 9 : Math.round(1 + (i * 8) / (n - 1));
}

/** One-paragraph summary at the top of a page. */
export function Summary({children}) {
  return (
    <div className={styles.summary}>
      <span className={styles.slabel}>In short</span>
      {children}
    </div>
  );
}

/** Numbered process, coloured start → finish. steps: [{title, role?, who?, text?, to?}] */
export function Flow({steps, label}) {
  const roles = Array.from(new Set(steps.filter((s) => s.role).map((s) => s.role)));
  return (
    <div className={styles.flowWrap}>
      <div className="progress-key" aria-hidden="true">
        <span>Start</span>
        <span className="progress-key__bar" />
        <span>Finish</span>
      </div>
      <ol className={styles.flow} aria-label={label || 'Process'}>
        {steps.map((s, i) => {
          const inner = (
            <>
              <span className={styles.num}>{i + 1}</span>
              <span className={styles.ftitle}>{s.title}</span>
              {s.role ? (
                <span className={styles.role} style={{'--rc': `var(--role-${s.role})`}}>
                  <i />
                  {s.who || ROLES[s.role].label}
                </span>
              ) : (
                s.who && <span className={styles.who}>{s.who}</span>
              )}
              {s.text && <span className={styles.ftext}>{s.text}</span>}
            </>
          );
          return (
            <li key={s.title} className={styles.fstep} style={{'--stage': `var(--stage-${stageFor(i, steps.length)})`}}>
              {s.to ? <Link to={s.to} className={styles.flink}>{inner}</Link> : <div className={styles.flink}>{inner}</div>}
            </li>
          );
        })}
      </ol>
      {roles.length > 0 && (
        <div className={styles.legend}>
          <span className={styles.legendTitle}>Who</span>
          {roles.map((r) => (
            <span key={r} style={{'--rc': `var(--role-${r})`}}>
              <i />
              {ROLES[r].label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Icon cards. items: [{icon?, title, text?, points?, to?, stage?}] */
export function Cards({items, cols}) {
  return (
    <div className={styles.cards} style={cols ? {'--cols': cols} : undefined}>
      {items.map((c) => {
        const body = (
          <>
            {c.icon && <span className={styles.cicon} aria-hidden="true">{c.icon}</span>}
            <span className={styles.ctitle}>{c.title}</span>
            {c.text && <span className={styles.ctext}>{c.text}</span>}
            {c.points && (
              <ul className={styles.cpoints}>
                {c.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </>
        );
        const style = c.stage ? {'--accent': `var(--${c.stage})`} : undefined;
        return c.to ? (
          <Link key={c.title} to={c.to} className={`${styles.card} ${styles.cardLink}`} style={style}>{body}</Link>
        ) : (
          <div key={c.title} className={styles.card} style={style}>{body}</div>
        );
      })}
    </div>
  );
}

/** Key-fact tiles. items: [{value, label, note?}] */
export function Facts({items}) {
  return (
    <div className={styles.facts}>
      {items.map((f, i) => (
        <div key={f.label} className={styles.fact} style={{'--accent': `var(--stage-${stageFor(i, items.length)})`}}>
          <span className={styles.fvalue}>{f.value}</span>
          <span className={styles.flabel}>{f.label}</span>
          {f.note && <span className={styles.fnote}>{f.note}</span>}
        </div>
      ))}
    </div>
  );
}

/** Yes/no decision path, with an optional second question on the "no" branch. */
export function Decision({start, question, yes, no, question2, yes2, no2}) {
  return (
    <div className={styles.decision} role="img" aria-label={`${start}. ${question} Yes: ${yes}. No: ${no}.${question2 ? ` Then: ${question2} Yes: ${yes2}. No: ${no2}.` : ''}`}>
      <div className={styles.dstart}>{start}</div>
      <div className={styles.darrow}>↓</div>
      <div className={styles.dq}>{question}</div>
      <div className={styles.dbranches}>
        <div className={styles.dyes}><span className={styles.dtag}>Yes</span>{yes}</div>
        <div className={styles.dno}>
          <span className={styles.dtag}>No</span>
          {no}
          {question2 && (
            <>
              <div className={styles.darrow}>↓</div>
              <div className={styles.dq}>{question2}</div>
              <div className={styles.dbranches}>
                <div className={styles.dyes}><span className={styles.dtag}>Yes</span>{yes2}</div>
                <div className={styles.dfail}><span className={styles.dtag}>No</span>{no2}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
