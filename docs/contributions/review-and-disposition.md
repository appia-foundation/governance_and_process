---
sidebar_position: 3
title: Review and Disposition
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair, editors, contributors and participants"
  when="Between the contribution deadline and the decision"
  goal="Every contribution and comment heard, considered and given a recorded outcome with a reason"
  steps={[
    {text: 'Participants review the contribution and comment on the GitHub issue before the meeting.'},
    {text: 'Editors prepare an analysis: how it fits the baseline, overlaps with other contributions, and a suggested way forward. Posted on the issue before the meeting.'},
    {text: 'The contributor presents. Questions and editors\' analysis are discussed in the meeting.'},
    {text: 'The Chair proposes an outcome and checks for consensus.'},
    {text: 'The outcome and reason are recorded in the minutes and on the issue, with a status label.'},
  ]}
  next={{label: 'What editors may and may not do', to: '/docs/roles/editors'}}
/>

## Before the meeting

- **Comment on the issue.** Questions, concerns and support must be posted on the GitHub issue, so the contributor and everyone else can see and respond to them. Side conversations may be used to understand a proposal, but anything intended to influence the decision must be put on the issue.
- **Editors' analysis.** Editors may analyse a contribution and recommend an outcome. They must post that analysis on the issue before the meeting, so the contributor can respond. The recommendation is input to the WG, not a decision. See [Editors](../roles/editors.md).
- **Comments made in a shared document** (for example Google Docs comments on a linked draft) must be summarised on the issue before the meeting, by the commenter or the editors, so they are on the record.
- **Identify overlaps early.** If two contributions change the same text, the editors link them and notify the Chair, so they are taken together.

## In the meeting

1. **The contributor presents**, briefly: what, why, and the proposed text. Participants are expected to have read it.
2. **Questions and discussion.** The editors give their analysis. The contributor responds.
3. **The Chair proposes an outcome** and asks for objections. See [Decision-making](../governance/decision-making.md).
4. **The Chair states the decision** in words that can be minuted, including any conditions ("agreed, subject to the editors aligning terminology with clause 3").

Contributions on the same subject should be taken together. The Chair should ensure progress is not held up by a contribution or contributor that is unavailable, for example by deferring that item rather than the whole topic.

## Outcomes

Every contribution and every review comment must receive one of these outcomes, recorded with a reason.

| Outcome | Meaning | GitHub label |
| --- | --- | --- |
| **Agreed** | Accepted as proposed. Editors implement it. | `status:accepted` |
| **Agreed with changes** | Accepted with the changes recorded in the decision. Editors implement it as amended. | `status:accepted` |
| **Revise and resubmit** | The WG supports the direction but needs a revised version. The contributor revises it for a later meeting. | `status:editor-review` |
| **Merged with another contribution** | The WG asks for this and another contribution to be combined. Named people do so and bring it back. | `status:editor-review` |
| **Not agreed** | Considered and not accepted, with the reason. | `status:not-accepted` |
| **Deferred** | Not considered or not concluded at this meeting. Carried to a named later meeting. | `status:needs-wg-decision` |
| **Noted** | A discussion paper or information item. No decision needed. | closed, or `question` |

"Not agreed" must carry a reason the contributor can understand and respond to. "Out of scope", "conflicts with clause 4.2 as agreed on 12 January", and "insufficient support; objections from three members on testability" are reasons. "The editors preferred a different approach" is not, unless the WG agreed it.

## Competing proposals

When two or more contributions, or a contribution and an editors' draft, propose different text or structure for the same part of a specification:

1. **Take them together**, on the same agenda item, after all have been circulated.
2. **Each author presents** on an equal footing, with equal time.
3. **Identify what they agree on** and what really differs. Often the differences are smaller than they look.
4. **The WG chooses**: one of them, one with parts of another, a merge done by named people, or a structure first and text later.
5. **If there is no Consensus**, the Chair may set up a short task force with the authors to produce a merged proposal, give it more time, or, as a last resort, put the alternatives to a Supermajority Vote ("Shall the WG adopt contribution #A as the baseline for clause 5?").

Which text becomes the baseline is a WG decision. See [The baseline](../governance/baseline.md).

## Comment resolution for formal reviews

For a formal review of a whole draft (for example before WG approval), a **comment resolution table** should be used instead of one issue per comment. Its columns follow the ISO [commenting template](https://helpdesk-docs.iso.org/article/299-commenting-template-guidelines) ("Template for comments and secretariat observations"), which participants from national bodies will recognise:

- Each comment has an ID, the commenter, clause, type (technical, editorial, general), comment and proposed change.
- The editors propose a resolution for each: accepted, accepted in principle (with how), not accepted (with reason).
- Technical and general comments must be resolved by the WG. Editorial comments may be resolved by the editors, and remain visible in the table so anyone can object.
- The completed table is circulated with the revised draft and kept with the minutes.

A template is on [Comment resolution](../templates/comment-resolution.md).

## Afterwards

- The Chair records the decision on the issue (outcome, reason, date, link to minutes) and sets the [status label](../github/workflow.md#issue-status).
- For accepted contributions, the editors open a pull request that references the issue ("Implements #NN") and ask the contributor to confirm it reflects the decision.
- The issue is closed when the pull request is merged into the working draft, or with the outcome if not accepted.
- **Comments carry forward.** When a contribution is revised or merged with another, or the text is restructured, comments already made on it are carried forward and answered, not lost. A restructured draft shows where earlier accepted changes and open contributions ended up (see [The baseline](../governance/baseline.md#a-new-draft-from-the-editors)).
