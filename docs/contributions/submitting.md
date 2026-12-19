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
    {text: 'In the summary, say which baseline version you are working from, and if you want a decision rather than discussion.'},
    {text: 'Submit by the contribution deadline: 7 calendar days before the meeting. [TO CONFIRM] The issue is assigned to the specification lead and circulated to members.'},
    {text: 'Check your contribution appears on the draft agenda. If not, comment on the issue and tag the Chair.'},
    {text: 'Be ready to present it, and answer questions on the issue before the meeting.'},
  ]}
  next={{label: 'Review and disposition', to: '/docs/contributions/review-and-disposition'}}
/>

## Where to submit

**In the GitHub repository for the specification, as an issue.** For the core specifications that is `appia-foundation/core-specifications`; for a task force, the task force's repository (for example `appia-foundation/TF-Conformity-Assessment`).

- Contributions MUST use the **Contribution** issue form. Select **which specification** it is made against; that specification's lead is assigned automatically, and the issue is circulated to members for review. See the [GitHub quick reference](../github/how-to.md#raise-an-issue-using-a-template).
- The material MAY be in the issue, in a linked pull request, or in an attached or linked document (Markdown, Word, PDF or Google Doc). For text changes a pull request against the specification branch is RECOMMENDED, because the change is exact and reviewable line by line.
- Announce it to the WG list with a link. The contribution itself MUST NOT be sent only by email or to individuals: email is for notification, the repository is the record. A document shared only on a drive or by email, with no issue, is not on the record and is not a contribution for the meeting.

## What to include

The form asks for:

| Field | Why |
| --- | --- |
| **Title** | Short and specific: "Spec 06: Restructure section 5 by control family" |
| **Which specification?** | Assigns the specification's lead and notifies them |
| **Section being updated** | Which part of the text it changes |
| **Summary and rationale** | What changes and why, **including the baseline version** you are working from, so nothing is lost when the text moves on |
| **Proposed text, or link** | The exact wording, or a linked document or pull request |
| **Related contributions** | Any open contribution on the same text (optional) |
| **Type of change** | Substantive or editorial |

By submitting, you confirm you have the right to contribute the material ([Project Charter §10](../governance/membership-agreement.md#pc-10)).

## Deadlines

| What | When | |
| --- | --- | --- |
| Contribution for **discussion** at a meeting, including any that needs a **decision** | By **7 calendar days** before the meeting (for example, by the end of Tuesday for a meeting the following Tuesday), so it can be circulated to members | **[TO CONFIRM]** |
| **Revised** version of an on-time contribution | Up to **2 working days** before the meeting, with changes marked | **[TO CONFIRM]** |
| Contribution submitted **after the deadline** | Taken as a late item, for information only | |
| **In-person meeting** | Contributions by **14 calendar days** before the meeting | **[TO CONFIRM]** |

Meeting notices MUST state the deadline as a date and time in UTC. If no time is stated, the deadline is 23:59 UTC on the deadline date. See [The meeting cycle](../meetings/cycle.md).

### Late contributions

A contribution submitted after the deadline:

- MUST be listed on the agenda as a **late item**, for presentation and discussion only.
- MUST NOT be decided at that meeting unless the WG agrees, at the start of the meeting and with no participant objecting, that it may be. A request from any participant for more review time MUST be granted.
- Otherwise rolls to the next meeting, where it counts as on time.

This prevents an on-time contribution being displaced by a late draft presented in the meeting.

## Size and form

- **One topic per contribution.** Unrelated changes SHOULD be separate contributions, so each can be decided on its merits.
- **Show the delta.** Use a pull request, tracked changes, or a "current text / proposed text" table, against the stated baseline.
- **Restructuring proposals** MUST include a summary and a mapping from the current structure to the proposed one.

## Withdrawing or revising

A contributor MAY revise or withdraw a contribution at any time before the decision, by commenting on the issue. A revision MUST state what changed since the previous version. After the WG has decided, a new proposal on the same text is a new contribution.
