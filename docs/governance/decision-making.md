---
sidebar_position: 2
title: Decision-making
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair, with all participants"
  when="Whenever the WG needs to agree something: a baseline, a contribution, a comment, an agenda"
  goal="A clear decision, taken by the right body, with a record anyone can check"
  steps={[
    {text: 'State the question and the proposed outcome, in words that can be minuted.'},
    {text: 'Ask for objections. Give objectors time to explain and the group time to respond.'},
    {text: 'No sustained objection: declare consensus and record it.'},
    {text: 'Sustained objection that cannot be resolved: take more time, revise the proposal, or go to a Supermajority Vote.'},
    {text: 'Record the outcome, any objections and the reasons, in the minutes and on the GitHub issue.'},
  ]}
  trouble={[
    'Attendance is low and the item is controversial: defer it, or confirm the decision by email or electronic vote.',
    'Someone says the process was not followed: stop, check, and minute the concern. See the end of this page.',
  ]}
/>

## Consensus first

The WG "will endeavor to make all decisions by Consensus" ([Charter App. A §3.1](../reference/membership-agreement.md#app-a-3-1)).

**Consensus** means "general agreement and the absence of sustained opposition, as determined by the Chairperson", and "does not necessarily require unanimity" ([Project Charter §22.5](../reference/membership-agreement.md#pc-22-5)).

In practice:

| Term | Meaning |
| --- | --- |
| **Support** | A participant agrees, or can live with the proposal. |
| **Comment** | A concern the group must consider. It can be addressed or, with a reason, not taken up. |
| **Objection** | A participant cannot accept the proposal and says why. The group must consider it and try to resolve it. |
| **Sustained objection** | An objection the participant maintains after discussion. While it stands, there is no consensus. |
| **Abstention** | A participant has no view. It does not block consensus. |

The Chair should:

- Make sure objections are heard and understood before calling consensus, and that the objector has had a fair chance to explain.
- Ask a participant with a minority objection whether recording it in the minutes is enough, or whether they sustain it.
- Not treat silence in a sparsely attended meeting as consensus on a controversial item.
- Use informal tools (a show of hands, a straw poll) to understand the room. These help find consensus; they are not formal votes.

## When there is no consensus: the Supermajority Vote

If consensus cannot be reached, the WG decides by a **Supermajority Vote** of the Steering Members and General Members in the WG ([App. A §3.1](../reference/membership-agreement.md#app-a-3-1)).

- **Threshold:** an affirmative vote of at least **75% of all Active Voting Members** of the WG ([Project Charter §22.15](../reference/membership-agreement.md#pc-22-15)). This is 75% of the eligible voters, not of the people who turn up.
- **Who votes:** Steering and General Members that are Active Voting Members. Contributor Members and non-members do not vote.
- **One vote per Member**, including its Affiliates.
- **The question** is phrased so it can be answered yes or no, for example "Shall the WG adopt contribution #61 as the baseline for clause 5?"
- **Electronic votes** need no advance notice, but must use a clear ballot with only "yes" and "no", and stay open for **at least 7 days** ([App. A §3.3](../reference/membership-agreement.md#app-a-3-3)). They are held in a GitHub vote issue, which is locked at the close. See [Reviews and votes in GitHub issues](review-issues.md#electronic-votes-in-an-issue).
- **The result** (votes for, against, abstentions, and who voted) is recorded in the minutes or a decision record. See the [vote issue template](../templates/review-issue.md#electronic-vote-issue) and [email E5](../templates/emails.md#e5-electronic-vote).

## Notice

| What | Minimum notice | Source |
| --- | --- | --- |
| In-person meeting | 30 days, in writing | [App. A §3.3](../reference/membership-agreement.md#app-a-3-3) |
| Teleconference | 7 days, in writing (for recurring calls, the first meeting of the series only) | [App. A §3.3](../reference/membership-agreement.md#app-a-3-3) |
| Electronic vote | None, but open at least 7 days with a yes/no ballot | [App. A §3.3](../reference/membership-agreement.md#app-a-3-3) |
| Contribution for discussion or decision at a meeting | Submitted by the contribution deadline: proposed 7 calendar days before the meeting | This guide **[TO CONFIRM]** |

The notice rules can be overridden only by unanimous consent of all Steering and General Members that have attended at least 50% of the last 4 WG meetings ([App. A §3.3](../reference/membership-agreement.md#app-a-3-3)).

## Decisions taken outside a meeting

Not every decision needs a call. Outside a meeting, every decision is hosted in a **GitHub issue**, and email only carries the link:

- **Call for consensus**: the Chair opens a review issue with the proposed decision and a closing date (normally 7 days **[TO CONFIRM]**), and emails the link. Participants comment or object on the issue. At the close the issue is locked, the Chair responds to each comment, and, if there are no sustained objections, records consensus on the issue and in the next minutes.
- **Electronic vote**, as above, when consensus cannot be reached, held in a vote issue.

See [Reviews and votes in GitHub issues](review-issues.md) for the full procedure.

There is no difference in standing between a decision made in a meeting and one made this way, as long as it was properly announced and recorded.

## Reopening a decision

A decision stands once recorded. The Chair may agree to reopen it when there is **new information** the WG did not have at the time, such as a new contribution, an implementation problem or an external change. Repeating the same arguments is not a reason to reopen. The reopening is minuted.

## If you think the process was not followed

1. **Raise it at the time**, in the meeting or on the issue, so it can be fixed quickly. Say what you think went wrong and what you are asking for (for example, "please put contribution #61 on the next agenda").
2. **The Chair responds** in writing on the issue or in the minutes, within a reasonable time.
3. **Formal appeal.** If it is not resolved, a WG Participant may appeal **procedural errors only, including lack of due process**, in writing to the Steering Committee, **no more than 30 days** after the alleged error. The SC resolves it impartially and should do so within 90 days ([App. A §3.2](../reference/membership-agreement.md#app-a-3-2)).

Appeals are about process (notice, agenda, a fair hearing, how consensus was judged), not about whether the technical outcome was right. A technical disagreement is handled by a new contribution.

The Project adheres to consensus-based due process, "including openness, balance, adequate notice and review periods, and fair and impartial consideration of views and objections" ([Project Charter §8](../reference/membership-agreement.md#pc-8)).
