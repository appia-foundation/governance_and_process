// The nine steps a contribution goes through. Edit the text here; the home page picks it up.
// "actor" must be one of the keys in ACTORS. "person" is left blank on purpose:
// this guide describes roles, not named individuals.

export const ACTORS = {
  contrib: {label: 'Contributor', person: ''},
  chair: {label: 'WG Chair', person: ''},
  wg: {label: 'Working Group', person: ''},
  editor: {label: 'Editors', person: ''},
};

// The three stages of the meeting cycle.
export const STAGES = {
  1: 'Before the meeting',
  2: 'During the meeting',
  3: 'After the meeting',
};

const C = '/docs/contributions';
const M = '/docs/meetings';

export const STEPS = [
  {
    stage: 1,
    title: 'Raise the contribution',
    actor: 'contrib',
    summary: 'Open a Contribution issue against the current baseline.',
    todo: [
      'Open a Contribution issue, choose the specification, and attach or link the material.',
      'In the summary, say which baseline version it changes, and if you want a decision rather than discussion.',
      'The specification lead is assigned automatically. By submitting, you confirm you have the right to contribute the material.',
    ],
    links: [
      {label: 'Submitting a contribution', to: `${C}/submitting`},
      {label: 'Contribution template', to: '/docs/templates/contribution'},
    ],
  },
  {
    stage: 1,
    title: 'Meet the deadline',
    actor: 'contrib',
    summary: 'Seven calendar days before the meeting, so it can be circulated.',
    todo: [
      'Submit by the contribution deadline (proposed: 7 calendar days before the meeting).',
      'The issue is circulated to members for review. Check it appears on the draft agenda; if not, comment on the issue.',
      'Late? It can still be presented for information, but the WG does not decide on it at that meeting unless nobody objects.',
    ],
    links: [
      {label: 'The meeting cycle', to: `${M}/cycle`},
    ],
  },
  {
    stage: 1,
    title: 'Put it on the agenda',
    actor: 'chair',
    summary: 'Every contribution received by the deadline is listed on the draft agenda.',
    todo: [
      'List every on-time contribution on the draft agenda, with a link, marked for decision, discussion or information.',
      'Circulate the draft agenda at the deadline, so participants have the full set to read.',
      'If time is short, say which items are deferred and why. Do not drop an item silently.',
    ],
    links: [
      {label: 'Setting the agenda', to: `${M}/agenda`},
      {label: 'Agenda template', to: '/docs/templates/agenda'},
    ],
  },
  {
    stage: 1,
    title: 'Review before the meeting',
    actor: 'wg',
    summary: 'Participants read the material and comment on the issue.',
    todo: [
      'Read contributions before the meeting. Comment on the GitHub issue, not by private email.',
      'Editors check the contribution against the baseline and flag overlaps or conflicts with other contributions.',
      'Questions to the contributor go on the issue, so the whole group sees the answers.',
    ],
    links: [
      {label: 'Review and disposition', to: `${C}/review-and-disposition`},
    ],
  },
  {
    stage: 2,
    title: 'Present it',
    actor: 'contrib',
    summary: 'The contributor presents and answers questions.',
    todo: [
      'Summarise the proposal and the rationale in a few minutes.',
      'Answer questions. Editors give their analysis in the meeting, in front of the group.',
      'Competing contributions on the same text are presented together, then discussed.',
    ],
    links: [
      {label: 'Running the meeting', to: `${M}/running`},
    ],
  },
  {
    stage: 2,
    title: 'Discuss and decide',
    actor: 'chair',
    summary: 'The Chair calls consensus, or the WG moves to a vote.',
    todo: [
      'State the proposed outcome and ask for objections. No sustained objection means consensus.',
      'Outcomes: agreed, agreed with changes, revise and resubmit, not agreed, or deferred.',
      'If consensus cannot be reached, a Supermajority Vote of Steering and General Members decides.',
    ],
    links: [
      {label: 'Decision-making', to: '/docs/governance/decision-making'},
    ],
  },
  {
    stage: 3,
    title: 'Record the decision',
    actor: 'chair',
    summary: 'Minutes and the issue say what was decided and why.',
    todo: [
      'Record the outcome, reason and any objections in the minutes.',
      'Copy the decision and date onto the issue and set the status label.',
      'Draft minutes are circulated within 2 working days.',
    ],
    links: [
      {label: 'Minutes', to: `${M}/minutes`},
    ],
  },
  {
    stage: 3,
    title: 'Implement in the working draft',
    actor: 'editor',
    summary: 'Editors make the agreed change by pull request.',
    todo: [
      'Make exactly what the WG agreed, in a pull request that says "Implements #NN".',
      'Ask the contributor to check the pull request reflects the decision.',
      'Editorial tidy-ups are fine. Any substantive change goes back to the WG.',
    ],
    links: [
      {label: 'What editors may and may not do', to: '/docs/roles/editors'},
    ],
  },
  {
    stage: 3,
    title: 'Approve into the baseline',
    actor: 'wg',
    summary: 'The WG approves the updated draft; a Chair merges.',
    todo: [
      'The WG approves the updated working draft as the new baseline (Draft Deliverable).',
      'A Chair applies the approval label and merges, then records the new baseline version.',
      'The next round of contributions is made against that new baseline.',
    ],
    links: [
      {label: 'The baseline', to: '/docs/governance/baseline'},
    ],
  },
];
