---
sidebar_position: 7
title: Emails
---

<Summary>

Emails only point people to the GitHub issue where the item is hosted. They carry the link and the closing date, not the material, and they ask for comments **on the issue**, not by reply. See [Reviews and votes in GitHub issues](../governance/review-issues.md).

</Summary>

Each template has a **Copy email** button. Replace every [placeholder]. Give times in UTC and at least one local time.

## E1. Meeting notice and call for contributions

Subject: [WG name] meeting [number], [date]: notice and call for contributions

Dear all,

The next [WG name] meeting is on [day date] at [HH:MM] UTC ([HH:MM] CET, [HH:MM] ET), [length], by [video call / in person at venue]. Joining details: [link].

Contributions for decision at this meeting must be raised as a Contribution issue in [repository link] by [date, time, time zone], against the current baseline ([version]). Contributions raised after that time will be taken for information only.

The draft agenda will be posted as a GitHub issue at the deadline.

Best regards,
[Name]
[WG name] Chair

When to send: at least 7 days before a teleconference (30 days before an in-person meeting), and before the contribution deadline.

## E2. Draft agenda and contributions

Subject: [WG name] meeting [number], [date]: draft agenda and contributions for review

Dear all,

The draft agenda for [date] is here: [agenda issue link].

Contributions for decision:

- #[NN] [title] ([contributor])
- #[NN] [title] ([contributor])

Please review them before the meeting and post any comments or questions on each contribution's issue, not by reply to this email, so the contributors and everyone else can see and respond to them.

If you think an item is missing from the agenda, please comment on the agenda issue.

Best regards,
[Name]

When to send: at the contribution deadline, 7 calendar days before the meeting.

## E3. Draft minutes

Subject: [WG name] meeting [number], [date]: draft minutes

Dear all,

The draft minutes of [date] are here: [issue or file link].

Decisions:

- #[NN] [title]: [outcome]
- #[NN] [title]: [outcome]

Please post any corrections on the minutes issue before the next meeting on [date], where the minutes will be put for approval.

The contribution deadline for that meeting is [date, time, time zone].

Best regards,
[Name]

When to send: within 2 working days of the meeting.

## E4. Review or call for consensus

Subject: [WG name] review: [topic] (comments on GitHub by [date])

Dear all,

[The Chair proposes the following decision / The following is open for review]: [one or two sentences].

The review is hosted on GitHub: [issue link]

Please post your comments, support or objections on that issue by [date, HH:MM time zone]. Please do not reply to this email with comments: only comments posted on the issue before the close will be considered. If you cannot use GitHub, ask [editor / Chair] to post your comment for you before the close.

At the close the issue will be locked, and [the Chair / the task force lead] will respond to each comment on the issue. If there are no sustained objections, consensus will be recorded there and in the next minutes.

Best regards,
[Name]

When to send: as soon as the review issue is opened. Allow at least 7 calendar days. **[TO CONFIRM]**

## E5. Electronic vote

Subject: [WG name] electronic vote: [question] (closes [date])

Dear all,

Consensus could not be reached on [topic] (see [issue link] and the minutes of [date]). Under Appendix A of the [Working Group Charter](../governance/membership-agreement.md#working-group-charter), the WG will decide by Supermajority Vote.

Question: Shall the WG [proposal]?

The vote is held on GitHub: [vote issue link]

Who votes: one vote per Steering or General Member that is an Active Voting Member of the WG, posted by that Member's voting representative as a single comment on the issue: "[Member organisation]: Yes" or "[Member organisation]: No".

The vote closes on [date, HH:MM time zone] (at least 7 days). Votes sent by email or posted after the close will not be counted. The proposal is carried if at least 75% of all Active Voting Members vote Yes, that is [number] of [number].

The result will be posted on the issue, announced on this list and recorded in the minutes.

Best regards,
[Name]
[WG name] Chair

When to send: when the vote issue is opened.

## E6. Review closed: outcome

Subject: [WG name] review closed: [topic]: [outcome]

Dear all,

The review of [topic] closed on [date]. Thank you to everyone who commented.

Outcome: [Agreed / Agreed with changes / Not agreed / Referred to the WG meeting on date].

Responses to each comment are on the issue: [issue link]. The outcome will be recorded in the minutes of [date].

Best regards,
[Name]

When to send: once every comment has a response on the issue.

## E7. New baseline approved

Subject: [WG name]: new baseline for [specification] ([version])

Dear all,

At the meeting on [date], the WG approved [specification] [version] as the new baseline (Draft Deliverable): [link to commit or release].

It includes: [#NN, #NN, #NN].

From now on, please make contributions against this version. Open contributions made against the previous baseline will be considered; the editors may ask authors to update them.

Best regards,
[Name]
