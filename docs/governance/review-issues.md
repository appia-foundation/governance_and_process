---
sidebar_position: 4
title: Reviews and Votes in GitHub Issues
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="WG Chair or Task Force Lead opens and closes it; all participants comment"
  when="Any time the group is asked to review, comment, object or vote outside a meeting"
  goal="One public place for every comment, a fixed closing date, and a recorded response to each comment"
  steps={[
    {text: 'Open a GitHub issue for the item using the Review or Electronic vote template. State the question, the material and the closing date and time.', email: {label: 'Templates', to: '/docs/templates/review-issue'}},
    {text: 'Email the WG list with the link. The email carries no material and asks for no replies.', email: {label: 'Email E4', to: '/docs/templates/emails#e4-review-or-call-for-consensus'}},
    {text: 'Participants comment, object or vote on the issue before the closing date. Comments sent by email are not counted.'},
    {text: 'At the closing date, the Chair or lead posts a closing comment and locks the issue. No further comments are accepted.'},
    {text: 'The Chair or lead reviews every comment and records a response to each on the issue.'},
    {text: 'The outcome is recorded on the issue and in the next minutes. The issue is closed.', email: {label: 'Email E6', to: '/docs/templates/emails#e6-review-closed-outcome'}},
  ]}
  trouble={[
    'Someone replies by email: ask them to post the comment on the issue before the closing date.',
    'A comment arrives after the issue is locked: it is not considered in this review. It can be raised as a new contribution.',
  ]}
/>

## The principle

**Every governance item MUST be hosted in a GitHub issue.** That includes contributions, reviews of a draft, calls for consensus, electronic votes, proposed process changes and corrections to minutes. The issue is the record of authority. Email is used only to announce that the issue exists and when it closes.

This gives every participant the same view of the same comments, a fixed and visible review window, and an auditable trail of how each comment was handled, which is what due process requires: adequate notice and review periods, and fair consideration of views and objections ([Project Charter §8](membership-agreement.md#pc-8)).

## The lifecycle of a review issue

| Stage | What happens | Who | Label **[TO CONFIRM]** |
| --- | --- | --- | --- |
| **1. Open** | Issue created from the template: what is being reviewed, links to the material, the question, the closing date and time with time zone | Chair or task force lead | `review-open` |
| **2. Circulate** | Email to the WG list with the link and closing date | Chair or lead | |
| **3. Comment period** | Participants post comments, objections, support or votes on the issue | All participants | `review-open` |
| **4. Close** | At the closing time, a closing comment is posted and the issue is **locked** | Chair or lead | `review-closed` |
| **5. Review** | Every comment gets a response: accepted, accepted with changes, not accepted (with reason), or for WG discussion | Chair or lead, with editors | `review-closed` |
| **6. Outcome** | Outcome recorded on the issue, in the minutes and by email; issue closed | Chair or lead | `status:accepted` or `status:not-accepted` |

## Review periods

| Item | Minimum period |
| --- | --- |
| Call for consensus on a decision | 7 calendar days **[TO CONFIRM]** |
| Review of a contribution or draft | 7 calendar days; 14 for a full draft **[TO CONFIRM]** |
| Electronic vote | At least 7 days, with a yes/no question ([Appendix A §3.3](membership-agreement.md#app-a-3-3)) |
| Corrections to draft minutes | Until the next meeting |

The closing time MUST be set when the issue is opened and MUST NOT be shortened. The Chair MAY extend it, for example if participants ask for more time, by posting a comment on the issue and emailing the list.

## Rules for participants

- **Comment on the issue, not by email.** Comments sent only by email, or to individuals, MUST NOT be considered as part of the review. If you cannot use GitHub, ask an editor or the Chair to post your comment for you, in your name, before the closing date.
- **One comment per point** SHOULD be used, so each can receive a response. State whether it is a comment or an objection, and propose a change where possible.
- **Identify your organisation** for objections and votes: state which Member you represent.
- **Do not rewrite comments.** Edit your own comment only to correct a typo; to change position, post a new comment, so the record remains intact.

## Closing and locking

At the closing time the Chair or lead:

1. Posts a closing comment: "Review closed at [time]. No further comments will be considered. Responses to each comment will follow."
2. **Locks the conversation**: in the issue's right-hand sidebar, click **Lock conversation**, choose the reason **Resolved** (or leave it blank), and confirm. See GitHub's documentation on [locking conversations](https://docs.github.com/en/communities/moderating-comments-and-conversations/locking-conversations).

A locked issue stops participants from adding comments. People with write access to the repository (Chairs, editors and administrators) can still comment, so the Chair can post the responses and the outcome. **Any comment posted after the close by anyone other than the Chair or lead responding to the review is not considered**, even though GitHub allows it. The issue stays visible to everyone.

## Reviewing the comments

After closing, the **WG Chair, or the task force lead for task force items**, reviews every comment received in the period:

- Each comment MUST receive a response, in a single summary comment or as replies, using the outcomes in [Review and disposition](../contributions/review-and-disposition.md).
- A comment that is not accepted MUST state the reason.
- An unresolved **objection** means there is no Consensus. The item MUST go to a WG meeting, a revised proposal or an electronic vote. The Chair MUST NOT overrule it outside the WG.
- For a large review, the responses can be a [comment resolution table](../templates/comment-resolution.md) attached to the issue.

Task Force Leads report the outcome to the WG as a contribution. A task force review does not constitute a WG decision. See [Task Force Leads](../roles/task-force-leads.md).

## Electronic votes in an issue

When Consensus cannot be reached, the WG decides by Supermajority Vote, and an electronic vote can be held in a GitHub issue:

- The issue states one **yes/no question**, the list of eligible Members (Active Voting Members, Steering and General), the threshold (75% of all Active Voting Members, [Project Charter §22.15](membership-agreement.md#pc-22-15)) and the closing date (at least 7 days, [Appendix A §3.3](membership-agreement.md#app-a-3-3)).
- Each Member's voting representative MUST post **one comment**: "**[Member organisation]: Yes**" or "**[Member organisation]: No**". If a Member posts more than once, the last vote before the close counts.
- At the close, the Chair locks the issue, counts the votes, posts the result (yes, no, not voted, and whether the threshold was met) and records it in the minutes.

**[TO CONFIRM]** Whether votes are cast on the issue, as above, or through a separate ballot tool with the result posted on the issue. A public vote on the issue is transparent; a separate ballot may suit Members who prefer not to vote in view of others.

## Which template to use

| Item | Template |
| --- | --- |
| A contribution for review and decision | [Contribution](../templates/contribution.md) |
| Review of a draft, call for consensus, process change | [Review issue](../templates/review-issue.md) |
| Electronic vote | [Electronic vote issue](../templates/review-issue.md#electronic-vote-issue) |
