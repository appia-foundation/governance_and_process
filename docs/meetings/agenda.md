---
sidebar_position: 2
title: Setting the Agenda
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair (or task force lead)"
  when="At the contribution deadline, 7 calendar days before the meeting [TO CONFIRM]"
  goal="An agenda that lists every on-time contribution, so participants know what will be decided and can prepare"
  steps={[
    {text: 'Start from the last meeting\'s actions and deferred items.'},
    {text: 'Add every contribution received by the deadline, with its issue link, marked for decision, discussion or information.', email: {label: 'Agenda template', to: '/docs/templates/agenda'}},
    {text: 'Group contributions on the same text into one item. Time-box each item.'},
    {text: 'Circulate the draft agenda to the WG list and post it in the repository.', email: {label: 'Email E2', to: '/docs/templates/emails#e2-draft-agenda-and-contributions'}},
    {text: 'Issue the final agenda 2 working days before. Mark late items "for information".'},
    {text: 'At the start of the meeting, propose the agenda for adoption.'},
  ]}
  trouble={[
    'More contributions than time: sequence by dependency and readiness, and say on the agenda which items roll to the next meeting.',
    'A contribution is missing from the agenda: the contributor comments on the issue and the Chair adds it or explains why.',
  ]}
/>

## Why it matters

The agenda tells participants, and the organisations they represent, what the WG will discuss and what it will decide. The earlier it is out, the better prepared the meeting. Circulate it as early as you can, and no later than the contribution deadline; circulate each contribution as soon as it is registered, rather than waiting for the agenda.

## What goes on the agenda

Every agenda must include these standing items, in this order:

1. Opening, attendance and apologies
2. Antitrust and IP reminder
3. Adoption of the agenda
4. Approval of the previous minutes
5. Review of actions
6. Contributions for decision
7. Contributions for discussion and information
8. Late items
9. Any other business
10. Next meeting and contribution deadline

Each contribution item must show: the issue number and title, the contributor, the specification and section, whether a decision is sought or the item is for discussion or information (the Chair determines this from the summary; the contributor may ask for it to be changed), and the time allocated.

## Rules for the Chair

- **List every on-time contribution.** The Chair may group, sequence or time-box items, but must not omit one. If an item cannot be reached, the agenda must say so and name the meeting it moves to.
- **Prioritise transparently.** The recommended order is: decisions that block other work; contributions to the current baseline in clause order; competing proposals together; new topics. Contributions circulated in advance must take precedence over material presented for the first time in the meeting.
- **No surprises.** A new draft, structure or substantive proposal not on the draft agenda is a [late item](../contributions/submitting.md#late-contributions), for information only, unless the WG agrees otherwise at the start of the meeting.
- **The Chair proposes, the WG adopts.** At the start of the meeting, the Chair proposes the agenda. Participants may ask for items to be added, moved or removed. If nobody objects, the change is made. If there is an objection, the Chair decides and the minutes must record it.

## Where the agenda lives

- Posted as a GitHub issue (or Discussion) in the specification repository, using the [agenda template](../templates/agenda.md), with links to each contribution issue. **[TO CONFIRM: issue or Discussions]**
- Linked from the meeting notice and the email to the WG list.
- The **WG agenda** view of the project board (issues labelled `status:needs-wg-decision`) shows what is awaiting a decision, and should match the agenda. See [Issues, labels and branches](../github/workflow.md#issue-status).
