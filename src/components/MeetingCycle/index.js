import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// The standard meeting cycle. Edit the timings here and on docs/meetings/cycle.md together.
const CYCLE = [
  {when: 'At least 7 days before', label: 'Meeting notice', who: 'Chair', text: 'Meeting called (30 days for in-person). Recurring calls need notice of the first one only.', tag: 'Charter'},
  {when: '7 calendar days before', label: 'Contribution deadline', who: 'Contributors', text: 'Contributions to be discussed are submitted as Contribution issues against the current baseline, and circulated to members.', tag: 'Proposed'},
  {when: '7 calendar days before', label: 'Draft agenda out', who: 'Chair', text: 'Draft agenda lists every on-time contribution, with links, marked for decision, discussion or information.', tag: 'Proposed'},
  {when: 'Before the meeting', label: 'Review', who: 'Everyone', text: 'Participants read and comment on the issues. Editors flag overlaps and conflicts.', tag: 'Proposed'},
  {when: '2 working days before', label: 'Final agenda', who: 'Chair', text: 'Final agenda and any revised contributions posted. Late items marked "for information".', tag: 'Proposed'},
  {when: 'Meeting', label: 'Present, discuss, decide', who: 'Working Group', text: 'Agenda adopted, contributions presented, decisions taken by consensus or vote.', tag: 'Charter'},
  {when: 'Within 2 working days', label: 'Draft minutes', who: 'Chair or note-taker', text: 'Decisions and actions recorded in the minutes and on each GitHub issue.', tag: 'Proposed'},
  {when: 'Next meeting', label: 'Minutes approved', who: 'Working Group', text: 'Draft minutes approved, with any corrections recorded.', tag: 'Proposed'},
];

export default function MeetingCycle({compact}) {
  return (
    <section className={compact ? styles.compact : styles.wrap} id="meeting-cycle">
      <div className={compact ? undefined : 'container'}>
        {!compact && <h2 className={styles.heading}>The meeting cycle</h2>}
        {!compact && (
          <p className={styles.lede}>
            Every contribution to be discussed is on the agenda and in participants' hands
            a week before the meeting. Tags show whether a timing comes from the Charter or is proposed here.
          </p>
        )}
        <div className="progress-key" aria-hidden="true">
          <span>Notice</span>
          <span className="progress-key__bar" />
          <span>Minutes approved</span>
        </div>
        <ol className={styles.timeline}>
          {CYCLE.map((c, i) => (
            <li key={c.label} className={styles.item} style={{'--stage': `var(--stage-${Math.round(1 + (i * 8) / (CYCLE.length - 1))})`}}>
              <span className={styles.when}>{c.when}</span>
              <div className={styles.card}>
                <div className={styles.head}>
                  <strong>{c.label}</strong>
                  <span className={c.tag === 'Charter' ? styles.tagCharter : styles.tagProposed}>{c.tag}</span>
                </div>
                <span className={styles.who}>{c.who}</span>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {!compact && (
          <p className={styles.more}>
            <Link to="/docs/meetings/cycle">The meeting cycle in detail →</Link>
          </p>
        )}
      </div>
    </section>
  );
}
