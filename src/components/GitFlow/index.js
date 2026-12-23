import React from 'react';
import styles from './styles.module.css';

// A numbered, left-to-right process, coloured from start (amber) to finish (navy).
// steps: [{title, who, text}]
export function ProcessSteps({steps, label}) {
  const n = steps.length;
  // Spread the nine progress colours across however many steps there are.
  const stageFor = (i) => (n === 1 ? 9 : Math.round(1 + (i * 8) / (n - 1)));
  // Rows of equal length: 6 steps -> 3 + 3, 5 -> 3 + 2, 4 or fewer -> one row.
  const cols = n <= 4 ? n : Math.ceil(n / 2);
  return (
    <div className={styles.wrap}>
      <div className="progress-key" aria-hidden="true">
        <span>Start</span>
        <span className="progress-key__bar" />
        <span>Finish</span>
      </div>
      <ol className={styles.steps} aria-label={label} style={{'--cols': cols}}>
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={styles.step}
            data-rowend={(i + 1) % cols === 0 ? 'true' : undefined}
            style={{'--stage': `var(--stage-${stageFor(i)})`}}>
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.title}>{s.title}</span>
            {s.who && <span className={styles.who}>{s.who}</span>}
            {s.text && <span className={styles.text}>{s.text}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function IssueToBaseline() {
  return (
    <ProcessSteps
      label="From issue to baseline"
      steps={[
        {title: 'Issue raised', who: 'Contributor', text: "Using the repository's issue form, so it has the right fields and labels."},
        {title: 'Discussed on the issue', who: 'WG Participants', text: 'Questions, support and concerns go on the issue, where everyone can see them.'},
        {title: 'Pull request raised', who: 'Contributor or editor', text: 'When the discussion shows the text should change. It links the issue.'},
        {title: 'Reviewed by the WG', who: 'All WG members', text: 'Comments and suggested changes on the pull request, within the review period.'},
        {title: 'Approved', who: 'Working Group', text: 'Consensus with no sustained objection, or a vote. Recorded in the minutes and on the issue.'},
        {title: 'Merged into the baseline', who: 'Chair or Vice Chair only', text: 'Merged into dev. The new baseline version is announced.'},
      ]}
    />
  );
}

// Branch model: task force branches -> dev (baseline) -> main (published).
export function BranchModel() {
  const tf = 'var(--stage-1)';
  const tf2 = 'var(--stage-3)';
  const dev = 'var(--stage-6)';
  const main = 'var(--stage-9)';
  const c = (x, y, col, k) => <circle key={k} cx={x} cy={y} r="7" fill={col} stroke="var(--ifm-background-color)" strokeWidth="2.5" />;
  return (
    <figure className={styles.figure}>
      <svg viewBox="0 0 860 330" role="img" aria-labelledby="bm-title bm-desc" className={styles.svg}>
        <title id="bm-title">Branch model</title>
        <desc id="bm-desc">
          Each task force or specification works on its own branch. When the work is mature, a pull request is raised into dev,
          reviewed by all Working Group members, and merged into dev by the Chair or Vice Chair once approved with no objections.
          After Steering Committee Final Approval, dev is merged into main.
        </desc>
        <defs>
          {[['tf', tf], ['tf2', tf2], ['main', main]].map(([k, col]) => (
            <marker key={k} id={`bm-arrow-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" style={{fill: col}} />
            </marker>
          ))}
        </defs>

        {/* lane labels */}
        <g className={styles.lane}>
          <text x="10" y="55" style={{fill: main}} className={styles.laneName}>main</text>
          <text x="10" y="73">Published (Final Deliverables)</text>
          <text x="10" y="145" style={{fill: dev}} className={styles.laneName}>dev</text>
          <text x="10" y="163">Baseline (WG-approved text)</text>
          <text x="10" y="235" style={{fill: tf}} className={styles.laneName}>spec/01-…</text>
          <text x="10" y="253">Task force branch</text>
          <text x="10" y="295" style={{fill: tf2}} className={styles.laneName}>spec/06-…</text>
          <text x="10" y="313">Task force branch</text>
        </g>

        {/* lines */}
        <line x1="220" y1="55" x2="840" y2="55" stroke={main} strokeWidth="5" strokeLinecap="round" />
        <line x1="220" y1="145" x2="840" y2="145" stroke={dev} strokeWidth="5" strokeLinecap="round" />
        <path d="M250 145 C 270 145, 270 235, 300 235 L 470 235" fill="none" stroke={tf} strokeWidth="4" />
        <path d="M290 145 C 310 145, 310 295, 340 295 L 640 295" fill="none" stroke={tf2} strokeWidth="4" />

        {/* pull requests back into dev */}
        <path d="M470 235 C 500 235, 500 155, 525 149" fill="none" stroke={tf} strokeWidth="3" strokeDasharray="6 5" markerEnd="url(#bm-arrow-tf)" />
        <path d="M640 295 C 680 295, 680 155, 705 149" fill="none" stroke={tf2} strokeWidth="3" strokeDasharray="6 5" markerEnd="url(#bm-arrow-tf2)" />
        {/* release into main */}
        <path d="M770 145 C 790 145, 790 65, 808 59" fill="none" stroke={main} strokeWidth="3" strokeDasharray="6 5" markerEnd="url(#bm-arrow-main)" />

        {/* commits */}
        {[230, 530, 710].map((x, i) => c(x, 145, dev, `d${i}`))}
        {[240, 812].map((x, i) => c(x, 55, main, `m${i}`))}
        {[330, 390, 450].map((x, i) => c(x, 235, tf, `a${i}`))}
        {[370, 450, 530, 610].map((x, i) => c(x, 295, tf2, `b${i}`))}

        {/* annotations */}
        <g className={styles.note}>
          <text x="315" y="182">Pull request into dev,</text>
          <text x="315" y="198">reviewed by the WG</text>
          <text x="718" y="222">No objections:</text>
          <text x="718" y="238">Chair or Vice Chair</text>
          <text x="718" y="254">merges into dev</text>
          <text x="600" y="95">After Steering Committee</text>
          <text x="600" y="111">Final Approval → main</text>
        </g>
      </svg>
      <figcaption className={styles.caption}>
        Each task force works on its own branch. When the work is mature, a pull request goes into <code>dev</code>, the whole
        Working Group reviews it, and the Chair or Vice Chair merges it once it is approved with no objections. Nobody else merges into <code>dev</code> or <code>main</code>.
      </figcaption>
    </figure>
  );
}
