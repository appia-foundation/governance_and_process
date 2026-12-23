---
sidebar_position: 2
title: Decision-making
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair, with all participants"
  when="Whenever the WG must agree something: a baseline, a contribution, a comment disposition, an agenda"
  goal="A decision taken by the right body, by the right method, with a record anyone can audit"
  steps={[
    {text: 'State the question and the proposed outcome in words that can be minuted.'},
    {text: 'Call for objections. Give objectors time to state their reasons and the group time to respond.'},
    {text: 'No sustained objection: declare Consensus and record it.'},
    {text: 'Sustained objection that cannot be resolved: allow more time, revise the proposal, or move to a Supermajority Vote.'},
    {text: 'Record the outcome, any objections and the reasons in the minutes and on the GitHub issue.'},
  ]}
  trouble={[
    'Attendance is low and the item is contested: defer it, or confirm the decision by a call for consensus in a GitHub issue.',
    'A participant states that the process was not followed: pause, check, and minute the concern. See the end of this page.',
  ]}
/>

## How a decision is reached {#how-a-decision-is-reached}

<Decision
  start="The Chair states the proposed outcome and calls for objections"
  question="Is there Consensus (general agreement, no sustained objection)?"
  yes="Decided. Recorded in the minutes and on the issue."
  no="Allow more time, revise the proposal, or move to a vote."
  question2="Supermajority Vote: do at least 75% of all Active Voting Members vote yes?"
  yes2="Carried. Recorded with the vote count."
  no2="Not carried. The proposal is not adopted."
/>

## Consensus first

The WG "will endeavor to make all decisions by Consensus" ([Appendix A §3.1](membership-agreement.md#app-a-3-1)) **(Charter)**.

**Consensus** means "general agreement and the absence of sustained opposition, as determined by the Chairperson of the relevant decision-making body, and does not necessarily require unanimity" ([Project Charter §22.5](membership-agreement.md#pc-22-5)) **(Charter)**.

| Position | Meaning | Effect on Consensus |
| --- | --- | --- |
| **Support** | The participant agrees, or can accept the proposal. | Contributes to Consensus. |
| **Comment** | A concern the WG must consider. It may be addressed or, with a stated reason, not taken up. | Does not block. |
| **Objection** | The participant cannot accept the proposal and states why. The WG must consider it and attempt to resolve it. | Blocks until resolved or withdrawn. |
| **Sustained objection** | An objection maintained after discussion. | While it stands, there is no Consensus. |
| **Abstention** | The participant takes no position. | Does not block. |

Consensus is assessed on the **substance of objections, not the number of voices**: an objection is resolved when it has been addressed, or when the WG has considered it and the objector agrees that recording it is sufficient. The IETF's guidance on rough consensus, [RFC 7282](https://www.rfc-editor.org/rfc/rfc7282), is a useful reference for Chairs: it describes a process that is supposed not to be run by "majority rule".

When assessing Consensus, the Chair:

- must make sure each objection is heard and understood, and that the objector has had a fair opportunity to explain it, before declaring Consensus.
- should ask a participant with a minority objection whether recording it in the minutes is sufficient, or whether they sustain it.
- must not treat silence in a sparsely attended meeting as Consensus on a contested item.
- may use informal tools (a show of hands, a straw poll) to gauge the room. These inform the assessment; they are not formal votes.

## When Consensus cannot be reached: the Supermajority Vote

If Consensus cannot be reached, the WG decides by **Supermajority Vote** of the Steering Members and General Members in the WG ([Appendix A §3.1](membership-agreement.md#app-a-3-1)) **(Charter)**.

| Parameter | Rule | Source |
| --- | --- | --- |
| Threshold | Affirmative vote of at least **75% of all Active Voting Members** of the WG: the denominator is all eligible voters, not those present | [Project Charter §22.15](membership-agreement.md#pc-22-15) |
| Electorate | Steering and General Members that are Active Voting Members; Contributor Members and non-members do not vote | [§22.1](membership-agreement.md#pc-22-1), [§5.3](membership-agreement.md#pc-5-3) |
| Weight | One vote per Member, including its Affiliates | [§22.1](membership-agreement.md#pc-22-1) |
| Question | must be answerable yes or no, for example "Shall the WG adopt contribution #61 as the baseline for clause 5?" | [Appendix A §3.3](membership-agreement.md#app-a-3-3) |
| Electronic ballot | No advance notice required; yes/no options only; open for **at least 7 days** | [Appendix A §3.3](membership-agreement.md#app-a-3-3) |
| Record | Votes for and against, non-voters and whether the threshold was met, in the minutes or a decision record | This guide |

Electronic votes are held in a GitHub vote issue that is locked at the close. See [Reviews and votes in GitHub issues](review-issues.md#electronic-votes-in-an-issue), the [vote issue template](../templates/review-issue.md#electronic-vote-issue) and [email E5](../templates/emails.md#e5-electronic-vote).

## Notice

| Item | Minimum notice | Source |
| --- | --- | --- |
| In-person meeting | 30 days, in writing | [Appendix A §3.3](membership-agreement.md#app-a-3-3) **(Charter)** |
| Teleconference | 7 days, in writing (for a recurring series, the first meeting only) | [Appendix A §3.3](membership-agreement.md#app-a-3-3) **(Charter)** |
| Electronic vote | None; open at least 7 days with a yes/no ballot | [Appendix A §3.3](membership-agreement.md#app-a-3-3) **(Charter)** |
| Contribution for discussion or decision | By the contribution deadline: 7 calendar days before the meeting | [Submitting](../contributions/submitting.md#deadlines) **[TO CONFIRM]** |

The Charter notice requirements can be overridden only by unanimous consent of all Steering and General Members that attended and participated in at least 50% of the last 4 WG meetings ([Appendix A §3.3](membership-agreement.md#app-a-3-3)).

## Decisions outside a meeting

Outside a meeting, every decision must be hosted in a **GitHub issue**; email carries the link only.

- **Call for consensus.** The Chair opens a review issue stating the proposed decision and a closing time (at least 7 calendar days **[TO CONFIRM]**), and emails the link. Participants comment or object on the issue. At the close the issue is locked, the Chair responds to each comment and, if there is no sustained objection, records Consensus on the issue and in the next minutes.
- **Electronic vote.** Used when Consensus cannot be reached, as above.

A decision taken this way has the same standing as one taken in a meeting, provided it was properly announced and recorded. See [Reviews and votes in GitHub issues](review-issues.md).

## Reopening a decision

A recorded decision stands. The Chair may reopen it when presented with **new information** the WG did not have at the time, such as a new contribution, an implementation finding or an external change. Restating arguments already considered is not grounds for reopening. A reopening must be minuted.

## If you think the process was not followed

1. **Raise it at the time**, in the meeting or on the issue, stating what went wrong and the remedy sought (for example, "please list contribution #61 on the next agenda").
2. **The Chair responds** in writing, on the issue or in the minutes, within a reasonable time.
3. **Formal appeal.** If the matter is not resolved, a WG Participant may appeal **procedural errors only, including lack of due process**, in writing to the Steering Committee, no more than **30 days** after the alleged error. The Steering Committee resolves the appeal impartially, normally within 90 days ([Appendix A §3.2](membership-agreement.md#app-a-3-2)) **(Charter)**.

An appeal concerns process (notice, agenda, a fair hearing, how Consensus was assessed), not whether the technical outcome was right. A technical disagreement is addressed by a new contribution.

These steps give effect to the Project's commitment to consensus-based due process, "including openness, balance, adequate notice and review periods, and fair and impartial consideration of views and objections" ([Project Charter §8](membership-agreement.md#pc-8)). The same principles underpin the [ANSI Essential Requirements](https://www.ansi.org/american-national-standards/ans-introduction/essential-requirements), which require prompt consideration of the written views and objections of all participants.
