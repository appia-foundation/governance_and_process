---
sidebar_position: 5
title: Review and Vote Issues
---

Use these for any review, call for consensus or electronic vote held outside a meeting. See [Reviews and votes in GitHub issues](../governance/review-issues.md) for the process.

## Review issue

Title: `[Review] [what is being reviewed] (closes [date])`

```markdown
## What is being reviewed
[One or two sentences: the document, contribution, decision or process change.]

**Material:** [links to the issue, pull request or document, with version]
**Specification / area:** [e.g. 06 AI System Technical Requirements, or "WG process"]
**Raised by:** [WG Chair / task force lead, name]

## The question
[What participants are asked: e.g. "Do you support adopting contribution #61 as the
baseline for clause 5?" or "Please comment on the draft by clause."]

## Review period
- **Opens:** [date]
- **Closes:** [date, HH:MM time zone]
- After the close, this issue will be locked. Comments posted after the close,
  or sent by email, will not be considered.

## How to respond
- Post your comment below. One comment per point, please.
- Say whether it is a **comment** or an **objection**, and propose a change if you can.
- Say which Member organisation you are responding for, where it matters.
- If you cannot use GitHub, ask an editor or the Chair to post your comment for you
  before the close.

## What happens next
The [WG Chair / task force lead] will respond to every comment on this issue and record the
outcome here and in the minutes of [meeting date].
```

## Electronic vote issue

Title: `[Vote] [question] (closes [date])`

```markdown
## Question
**Shall the [WG name] [proposal]?**

Vote **Yes** or **No**.

**Background:** consensus could not be reached on [topic]. See [issue / minutes link].

## Who votes
One vote per Steering or General Member that is an Active Voting Member of the WG
(Project Charter §22.1). Contributor Members and non-members do not vote.
Eligible Members: [list or link].

## Threshold
Carried if at least 75% of all Active Voting Members vote Yes:
[number] of [number] (Project Charter §22.15).

## Voting period
- **Opens:** [date]
- **Closes:** [date, HH:MM time zone] (at least 7 days, WG Charter App. A §3.3)
- The issue will be locked at the close. Votes posted after the close, or sent by
  email, will not be counted.

## How to vote
Post one comment in this exact form:

> **[Member organisation]: Yes**

or

> **[Member organisation]: No**

If you post more than once, your last vote before the close counts.
Please keep discussion to the background issue, so the votes are easy to count.

## Result (completed by the Chair after the close)
- Yes: [n]   No: [n]   Did not vote: [n]
- Result: Carried / Not carried
- Recorded in the minutes of [date]: [link]
```

## Closing comment

Post at the closing time, then lock the issue.

```markdown
**Review closed at [HH:MM time zone, date].** No further comments will be considered.
[Number] comments were received. Responses to each will be posted here by [date],
and the outcome will be recorded in the minutes of [meeting date].
```

## Outcome comment

```markdown
## Outcome
**[Agreed / Agreed with changes / Not agreed / Referred to the WG meeting on date]**

| Comment | From | Response |
|---|---|---|
| [link to comment] | [name, organisation] | Accepted |
| [link to comment] | [name, organisation] | Accepted with changes: [what] |
| [link to comment] | [name, organisation] | Not accepted: [reason] |
| [link to comment] | [name, organisation] | Objection maintained: referred to WG meeting on [date] |

Recorded in the minutes of [date]: [link]
```

## Issue forms for repositories

For the repository administrator: save as `.github/ISSUE_TEMPLATE/review.yml` and `.github/ISSUE_TEMPLATE/vote.yml`. **[TO CONFIRM]** Create the labels `review-open`, `review-closed` and `vote` first.

```yaml
name: Review or call for consensus
description: Chairs and task force leads. Ask the group to review, comment or object by a closing date
title: "[Review] "
labels: ["review-open"]
body:
  - type: textarea
    id: what
    attributes:
      label: What is being reviewed
      description: The document, contribution, decision or process change, with links and version.
    validations:
      required: true
  - type: textarea
    id: question
    attributes:
      label: The question
      description: What participants are asked to do or decide.
    validations:
      required: true
  - type: input
    id: closes
    attributes:
      label: Closes
      description: Date, time and time zone. At least 7 calendar days from today.
      placeholder: e.g. 15 January 2027, 17:00 UTC
    validations:
      required: true
  - type: markdown
    attributes:
      value: |
        **How to respond:** post comments below, one per point, saying whether each is a comment or an objection.
        Comments after the close, or by email, will not be considered. The issue will be locked at the close.
```

```yaml
name: Electronic vote
description: Chairs only. A yes/no Supermajority Vote when consensus cannot be reached
title: "[Vote] "
labels: ["vote", "review-open"]
body:
  - type: input
    id: question
    attributes:
      label: Question (answerable Yes or No)
      placeholder: Shall the WG ...?
    validations:
      required: true
  - type: textarea
    id: background
    attributes:
      label: Background
      description: Why consensus could not be reached, with links.
    validations:
      required: true
  - type: textarea
    id: eligible
    attributes:
      label: Eligible Members and threshold
      description: Active Voting Members (Steering and General) and the number of Yes votes needed (75% of all of them).
    validations:
      required: true
  - type: input
    id: closes
    attributes:
      label: Closes
      description: Date, time and time zone. At least 7 days from today.
    validations:
      required: true
  - type: markdown
    attributes:
      value: |
        **How to vote:** post one comment: "**[Member organisation]: Yes**" or "**[Member organisation]: No**".
        Your last vote before the close counts. The issue will be locked at the close.
```
