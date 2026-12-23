// Roles, their colours and the "who does what" list.
// Edit the text here; the Roles pages pick it up.

export const ROLES = {
  sc: {label: 'Steering Committee', short: 'SteerCo', line: 'Governs the Project, gives Final Approval and hears appeals.', to: '/docs/roles/steering-committee'},
  pc: {label: 'Project Chairperson', short: 'Project Chair', line: 'Leads the Steering Committee and publishes Final Deliverables.', to: '/docs/roles/steering-committee#project-chairperson'},
  chair: {label: 'WG Chair', short: 'Chair', line: 'Runs the Working Group: notice, agenda, consensus, records and merges.', to: '/docs/roles/wg-chair'},
  vice: {label: 'WG Vice Chair', short: 'Vice Chair', line: 'Deputises for the Chair, with the same authority, including merges.', to: '/docs/roles/vice-chair'},
  tf: {label: 'Task Force Lead', short: 'TF Lead', line: 'Runs a task force and brings its output to the WG as a contribution.', to: '/docs/roles/task-force-leads'},
  editor: {label: 'Editor', short: 'Editor', line: 'Maintains a specification and implements exactly what the WG decides.', to: '/docs/roles/editors'},
  wg: {label: 'Working Group', short: 'WG', line: 'All WG Participants together: the only body that decides content.', to: '/docs/governance/structure'},
  contrib: {label: 'Contributor', short: 'Contributor', line: 'Any WG Participant: proposes, reviews, comments and, if eligible, votes.', to: '/docs/roles/contributors'},
  nonmember: {label: 'Non-member', short: 'Non-member', line: 'Takes part only when the WG allows, under the Non-Member Agreement.', to: '/docs/roles/contributors#non-members'},
  admin: {label: 'Repository Administrator', short: 'Repo Admin', line: 'Maintains repositories, access, issue forms, labels and automation.', to: '/docs/roles/repository-administrator'},
};

// Each activity: who does it, and who decides or signs it off.
export const STAGES = [
  {
    stage: 'Prepare',
    items: [
      {what: 'Submit a contribution by the deadline', does: ['contrib'], decides: []},
      {what: 'Triage and assign contributions', does: ['editor', 'tf'], decides: ['chair']},
      {what: "Post the editors' analysis on the issue", does: ['editor'], decides: []},
      {what: 'Give notice and circulate the agenda', does: ['chair', 'vice', 'tf'], decides: ['chair']},
    ],
  },
  {
    stage: 'Meet and decide',
    items: [
      {what: 'Run the meeting and judge consensus', does: ['chair', 'vice', 'tf'], decides: ['chair']},
      {what: 'Decide the content of a specification', does: ['wg'], decides: ['wg']},
      {what: 'Run a review or call for consensus in an issue', does: ['chair', 'vice', 'tf'], decides: ['wg']},
      {what: 'Hold an electronic vote', does: ['chair', 'vice'], decides: ['wg']},
    ],
  },
  {
    stage: 'Record and implement',
    items: [
      {what: 'Minutes, and the decision on each issue', does: ['chair', 'vice', 'editor'], decides: ['chair']},
      {what: 'Implement agreed changes in the working draft', does: ['editor'], decides: ['chair']},
    ],
  },
  {
    stage: 'Approve and publish',
    items: [
      {what: 'Approve a new baseline (Draft Deliverable)', does: ['wg'], decides: ['wg']},
      {what: 'Merge into dev (the baseline)', does: ['chair', 'vice'], decides: ['wg']},
      {what: 'Present for Final Approval', does: ['chair', 'pc'], decides: []},
      {what: 'Final Approval and publication', does: ['pc'], decides: ['sc']},
    ],
  },
  {
    stage: 'Oversee',
    items: [
      {what: 'Hear an appeal on procedure', does: ['contrib'], decides: ['sc']},
      {what: 'Maintain repositories, forms and access', does: ['admin'], decides: []},
    ],
  },
];
