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

**In the GitHub repository for the specification, as an issue.** For the core specifications that is the `appia-foundation/core-specifications` repository.

- Use the **Contribution** issue form. Choose **which specification** it is made against; that specification's lead is assigned automatically, and the issue is circulated to Working Group members for review. The form is live in `core-specifications`.
- Put the material in the issue, in a linked pull request, or in an attached document (Markdown, Word or PDF). A pull request against the spec branch is best for text changes, because the change is exact and reviewable line by line.
- Email the WG list to say the contribution is there, with a link. **Do not send the contribution itself only by email or to individuals.** Email is for notification; the repository is the record. A document shared only on a drive or by email, with no issue, is not on the record and is not a contribution for the meeting.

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
