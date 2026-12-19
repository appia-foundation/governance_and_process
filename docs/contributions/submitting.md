---
sidebar_position: 2
title: Submitting a Contribution
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="Any WG Participant"
  when="When you want the WG to change, add to or restructure a specification"
  goal="A contribution the whole WG can read before the meeting, on the agenda, against the right baseline"
  steps={[
    {text: 'Check the current baseline version for the specification, and any open contributions on the same text.'},
    {text: 'Open a Contribution issue in the specification repository, using the template. Attach or link your material.', email: {label: 'Template', to: '/docs/templates/contribution'}},
    {text: 'Say what you want the WG to do: decide, discuss or note. Name the target meeting.'},
    {text: 'Submit by the contribution deadline: 7 calendar days before the meeting for anything needing a decision. [TO CONFIRM]'},
    {text: 'Check your contribution appears on the draft agenda. If not, comment on the issue and tag the Chair.'},
    {text: 'Be ready to present it, and answer questions on the issue before the meeting.'},
  ]}
  next={{label: 'Review and disposition', to: '/docs/contributions/review-and-disposition'}}
/>

## Where to submit

**In the GitHub repository for the specification, as an issue.** For the core specifications that is the `appia-foundation/core-specifications` repository.

- Use the **Meeting contribution** issue form. Choose who it is **Submitted to** (the Working Group or a task force) and **which specification** it is made against. The labels and the right editors follow automatically. **[TO CONFIRM: form proposed for `core-specifications` in pull request #57.]**
- Put the material in the issue, in a linked pull request, or in an attached document (Markdown, Word or PDF). A pull request against the spec branch is best for text changes, because the change is exact and reviewable line by line.
- Email the WG list to say the contribution is there, with a link. **Do not send the contribution itself only by email or to individuals.** Email is for notification; the repository is the record.

## What to include

| Field | Why |
| --- | --- |
| **Title** | Short and specific: "Spec 06: Restructure clause 5 by control family" |
| **Submitted to** | The Working Group, or the task force or ad hoc group that will consider it. Only Working Group decision items go on the WG agenda; task force items go to that group's lead and meeting |
| **Specification and clauses** | Which specification and text it is made against, or "not one specification's text" for a task force work item |
| **Baseline version** | The version, commit or Draft Deliverable it is made against, so nothing is lost when the text moves on |
| **Type** | Text change, structural proposal, candidate draft, discussion paper, review comment |
| **Action sought** | Decision, discussion or for information |
| **Target meeting** | The meeting at which you want it considered |
| **Summary and rationale** | What changes and why, in a few paragraphs |
| **Proposed text** | The exact wording, or a pull request |
| **Related contributions** | Any open contribution on the same text, and how yours relates to it |
| **Contribution rights** | Confirmation that you own the material or have the right to contribute it, and any other known copyright owners (Project Charter §10) |

## Deadlines

| What | When | |
| --- | --- | --- |
| Contribution needing a **decision** | By **7 calendar days** before the meeting (for example, by the end of Tuesday for a meeting the following Tuesday) | **[TO CONFIRM]** |
| **Revised** version of an on-time contribution | Up to **2 working days** before the meeting, with changes marked | **[TO CONFIRM]** |
| Contribution for **discussion or information** only | Preferably by the same deadline; can be added later as a late item | |
| **In-person meeting** | Contributions needing a decision by **14 calendar days** before the meeting | **[TO CONFIRM]** |

Times are 23:59 in the Chair's time zone unless the meeting notice says otherwise. Meeting notices give the deadline as a date and time with the time zone.

### Late contributions

A contribution submitted after the deadline:

- Is listed on the agenda as a **late item**, for presentation and discussion only.
- Is **not decided** at that meeting, unless the WG agrees at the start of the meeting that it may be (no objection from any participant). Any participant can ask for more time to review, and that request is granted.
- Otherwise rolls to the next meeting, where it counts as on time.

This is why an on-time contribution cannot simply be overtaken by a late draft presented in the meeting.

## Size and form

- **One topic per contribution.** Several unrelated changes should be separate contributions, so each can be decided on its merits.
- **Show the change.** Use a pull request, tracked changes, or a "current text / proposed text" table, against the stated baseline.
- **Long or restructuring proposals** include a short summary and a mapping from the current structure to the new one.

## Withdrawing or revising

You can revise or withdraw your contribution at any time before the decision, by commenting on the issue. A revision says what changed since the last version. After the WG has decided, a new proposal on the same text is a new contribution.
