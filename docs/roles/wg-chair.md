---
sidebar_position: 3
title: WG Chair
---

import QuickGuide from '@site/src/components/QuickGuide';

<QuickGuide
  who="The Working Group Chair (with the Vice Chair)"
  when="Every meeting cycle, every review and every decision"
  goal="A fair, transparent process: every contribution heard, every decision taken by the WG and recorded"
  steps={[
    {text: 'Give notice of meetings, and set and circulate the agenda 7 calendar days before.', email: {label: 'Agenda template', to: '/docs/templates/agenda'}},
    {text: 'Run the meeting impartially: adopt the agenda, hear contributors, judge consensus.'},
    {text: 'Record each decision in the minutes and on the GitHub issue.'},
    {text: 'Run reviews and votes in GitHub issues, lock them at the close, and respond to each comment.'},
    {text: 'Merge approved changes into the baseline, and report progress to the Steering Committee.'},
  ]}
/>

## Purpose

Each Working Group designates a Chair ([Appendix A §1](../governance/membership-agreement.md#app-a-1)). The Chair runs the Working Group's process. They are responsible for **how** decisions are made, not for **what** the specification says: the content is decided by the WG. The Chair normally serves a 2-year term, after which nominations reopen **[TO CONFIRM]**. See [How people are appointed](index.md#how-people-are-appointed).

## Responsibilities

### Notice and agenda

- Issue written notice of meetings and votes: at least 30 days for in-person meetings and 7 days for teleconferences (first of a recurring series), and run electronic votes with a yes/no ballot open at least 7 days ([Appendix A §3.3](../governance/membership-agreement.md#app-a-3-3)).
- Publish the meeting schedule with the contribution deadline for each meeting.
- Circulate the draft agenda at the contribution deadline, listing **every** on-time contribution with a link, and the final agenda 2 working days before. See [Setting the agenda](../meetings/agenda.md).
- Never drop an on-time contribution silently. If it cannot be reached, say which meeting it moves to and why.

### Running meetings

- Open with attendance and the antitrust and IP reminders. See [Running the meeting](../meetings/running.md).
- Propose the agenda for adoption, and accept changes if nobody objects.
- Make sure each contributor presents their own contribution and can respond to comments.
- Take competing proposals together, on an equal footing.
- Keep to time without cutting off an objection that has not been heard.
- Not decide on substantial text that was not circulated in advance.

### Decisions

- Judge **consensus**: general agreement and the absence of sustained opposition ([Project Charter §22.5](../governance/membership-agreement.md#pc-22-5)).
- Ask minority objectors whether minuting their objection is enough, or whether they sustain it.
- Where consensus cannot be reached, give more time, ask for a revised proposal, or call a **Supermajority Vote** of Active Voting Members ([Appendix A §3.1](../governance/membership-agreement.md#app-a-3-1)).
- Not use a sparsely attended meeting to push through a controversial item.
- Agree to reopen a decision only when there is new information.
- Present the WG's draft to the WG for approval as a WG Approved Deliverable ([Appendix A §4.2](../governance/membership-agreement.md#app-a-4-2)).

### Records

- Name a note-taker, and circulate draft minutes within 2 working days. See [Minutes](../meetings/minutes.md).
- Record each decision on its GitHub issue, with the outcome, reason, date and a link to the minutes.
- Record the current baseline version in the repository. See [The baseline](../governance/baseline.md).
- Keep the attendance record, which determines who is an Active Voting Member ([Project Charter §22.1](../governance/membership-agreement.md#pc-22-1)).

### Reviews and votes in GitHub

- Open review and vote issues with a clear question and closing date, and email the link.
- At the close, post the closing comment and lock the issue.
- Respond to **every** comment with an outcome and reason, and record the result.

See [Reviews and votes in GitHub issues](../governance/review-issues.md).

### Repository

- Apply the `wg-approved` label and merge into `dev` only after the WG has approved.
- For a release, merge into `main` only with both `wg-approved` and `sc-approved`, after the 30-day period.
- Check that non-members have signed the Non-Member Agreement before they contribute.

### Reporting and appeals

- Report the WG's progress to the Steering Committee and the Project Chairperson.
- Respond in writing to process concerns raised by participants, and cooperate with any appeal to the Steering Committee ([Appendix A §3.2](../governance/membership-agreement.md#app-a-3-2)).

## Conduct

- **Be impartial.** When acting as a contributor, say so, and hand the item to the Vice Chair where possible.
- **Be transparent.** Discuss substance on the GitHub issue or in the meeting, not one-to-one.
- **Be consistent.** Apply the same deadlines and rules to everyone, including the editors and yourself.

## Limits

The Chair must not:

- Decide the content of a specification alone.
- Overrule a sustained objection outside the WG.
- Approve a baseline or deliverable without a WG decision.
- Merge their own contribution without the WG's agreement.
