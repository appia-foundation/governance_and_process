---
sidebar_position: 4
title: Minutes and Decision Records
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair, or a note-taker the Chair names at the start of the meeting"
  when="During the meeting; draft within 2 working days [TO CONFIRM]"
  goal="An accurate record of who attended, what was decided, why, and who will do what"
  steps={[
    {text: 'Name the note-taker at the start of the meeting.'},
    {text: 'Record attendance by name and Member organisation, and apologies.'},
    {text: 'For each item: the contribution, the outcome, the reason, and any objections.'},
    {text: 'Same day: copy each decision onto its GitHub issue and update the label.'},
    {text: 'Within 2 working days: circulate the draft minutes, marked DRAFT.', email: {label: 'Email E3', to: '/docs/templates/emails#e3-draft-minutes'}},
    {text: 'At the next meeting: approve the minutes with any corrections, then mark them APPROVED.'},
  ]}
/>

## What the minutes record

The [Linux Foundation Antitrust Policy](https://www.linuxfoundation.org/legal/antitrust-policy) asks participants to insist that minutes are prepared, distributed to all participants and accurately reflect what happened. Appia minutes MUST record:

| Section | Content |
| --- | --- |
| **Header** | WG, meeting number, date, time and time zone, Chair, note-taker, status (DRAFT or APPROVED) |
| **Attendance** | Name and Member organisation of each attendee; apologies |
| **Agenda** | As adopted, including any changes agreed at the start |
| **Previous minutes** | Approved, or approved with corrections (listed) |
| **Decisions** | For each item: contribution reference, outcome, reason, conditions, objections maintained and by whom (if they ask) |
| **Votes** | Question, votes for, against, abstentions, and whether the threshold was met |
| **Actions** | What, owner, due date, link to the issue |
| **Next meeting** | Date, time and the contribution deadline |

Minutes are a record of decisions and reasons, not a transcript. Discussion summaries SHOULD be short and neutral, and SHOULD attribute positions to organisations or individuals only where they ask, or where attribution explains an objection.

## Decision records

Each decision MUST also be recorded where people will look for it:

- **On the GitHub issue**: a comment from the Chair or editor, for example:

  > **WG decision, 13 January 2027:** Agreed with changes. The editors will align terms with clause 3. Objection from one member on testability recorded in the minutes. Minutes: link.

- **In a decision log** for the WG, a single list of decisions with dates and links. **[TO CONFIRM where it is kept]**

## Where minutes are kept

- Posted in the specification repository (for example `meetings/YYYY-MM-DD-wg.md`) or as a comment on the meeting's agenda issue. **[TO CONFIRM]**
- Linked from the email to the WG list.
- Kept private, like the repository, until the Project decides otherwise. Members MUST NOT publicly disclose Project material that has not been made public without Steering Committee or WG approval ([Project Charter §14](../governance/membership-agreement.md#pc-14)).

## Corrections

Any attendee MAY request a correction to draft minutes, on the issue or at the next meeting. The Chair accepts the correction or puts it to the WG, and the approved minutes MUST list the corrections made.
